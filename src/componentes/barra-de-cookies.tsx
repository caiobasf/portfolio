"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { cookies } from "@/content/site";
import { cn } from "@/lib/cn";

type Escolha = "aceitos" | "recusados";
type Fase = "pergunta" | "aceitando" | "recusando" | "fim";

const CHAVE = "cookies";
const EVENTO = "cookies-escolha";
const TOTAL_BISCOITOS = 3;
const MORDIDAS_POR_BISCOITO = 4;
const TOTAL_MORDIDAS = TOTAL_BISCOITOS * MORDIDAS_POR_BISCOITO;
const PASSO_MORDIDA_MS = 150;
const ease = [0.76, 0, 0.24, 1] as const;

function mordida(graus: number, distancia: number, raio: number) {
  const angulo = (graus * Math.PI) / 180;
  const passo = (raio * 0.85) / distancia;
  return [-1, 0, 1].map((k) => ({
    cx: 16 + Math.cos(angulo + k * passo) * distancia,
    cy: 16 + Math.sin(angulo + k * passo) * distancia,
    r: raio,
    graus,
  }));
}

const MORDIDAS = [
  mordida(-40, 14.5, 4.6),
  mordida(40, 12.5, 6.4),
  mordida(200, 7, 9),
  [{ cx: 16, cy: 16, r: 18, graus: 90 }],
];

const GOTAS_DE_MIGALHA = [
  { alcance: 10, desvio: -5 },
  { alcance: 15, desvio: 0 },
  { alcance: 20, desvio: 5 },
];

function lerEscolha(): Escolha | null {
  try {
    const valor = localStorage.getItem(CHAVE);
    return valor === "aceitos" || valor === "recusados" ? valor : null;
  } catch {
    return null;
  }
}

function salvarEscolha(escolha: Escolha) {
  try {
    localStorage.setItem(CHAVE, escolha);
  } catch {}
  window.dispatchEvent(new Event(EVENTO));
}

function assinarEscolha(aviso: () => void) {
  window.addEventListener(EVENTO, aviso);
  window.addEventListener("storage", aviso);
  return () => {
    window.removeEventListener(EVENTO, aviso);
    window.removeEventListener("storage", aviso);
  };
}

function assinarBoasVindas(aviso: () => void) {
  const observador = new MutationObserver(aviso);
  observador.observe(document.documentElement, { attributes: true, attributeFilter: ["data-welcomed"] });
  return () => observador.disconnect();
}

function Biscoito({ estado }: { estado: number }) {
  const id = useId();
  const buracos = MORDIDAS.slice(0, estado).flat();
  const ultima = estado > 0 ? MORDIDAS[estado - 1][1] : null;

  return (
    <div key={estado} className={cn("relative size-7", estado > 0 && "biscoito-mordido")}>
      <svg viewBox="0 0 32 32" className="size-full" aria-hidden>
        <defs>
          <mask id={id}>
            <rect width="32" height="32" fill="white" />
            {buracos.map((b, i) => (
              <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill="black" />
            ))}
          </mask>
        </defs>
        <g mask={`url(#${id})`}>
          <circle cx="16" cy="16" r="14" className="fill-fg" />
          <circle cx="11" cy="11" r="1.9" className="fill-bg" />
          <circle cx="20.5" cy="10" r="1.6" className="fill-bg" />
          <circle cx="21" cy="19" r="2" className="fill-bg" />
          <circle cx="11" cy="21" r="1.7" className="fill-bg" />
          <circle cx="16" cy="16" r="1.3" className="fill-bg" />
        </g>
      </svg>
      {ultima &&
        GOTAS_DE_MIGALHA.map((g, i) => {
          const rad = (ultima.graus * Math.PI) / 180;
          return (
            <span
              key={i}
              aria-hidden
              className="migalha absolute size-[3px] rounded-full bg-fg"
              style={
                {
                  left: `${(ultima.cx / 32) * 100}%`,
                  top: `${(ultima.cy / 32) * 100}%`,
                  "--mx": `${Math.cos(rad) * g.alcance + g.desvio}px`,
                  "--my": `${Math.sin(rad) * g.alcance + 14}px`,
                } as React.CSSProperties
              }
            />
          );
        })}
    </div>
  );
}

function Lixeira({ tampaRef }: { tampaRef: React.RefObject<SVGGElement | null> }) {
  return (
    <svg viewBox="0 0 28 32" className="size-full" aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M5 11 7 28.5A2 2 0 0 0 9 30.5H19A2 2 0 0 0 21 28.5L23 11Z"
        className="fill-bg stroke-fg"
        strokeWidth="2"
      />
      <path d="M11 15V26M14 15V26M17 15V26" className="stroke-fg" strokeWidth="1.6" />
      <g ref={tampaRef} className="lixeira-tampa">
        <path d="M3 8H25" className="stroke-fg" strokeWidth="2.4" />
        <path d="M11 8V5.5A1.5 1.5 0 0 1 12.5 4H15.5A1.5 1.5 0 0 1 17 5.5V8" className="stroke-fg" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function BarraDeCookies() {
  const salvo = useSyncExternalStore<Escolha | null | "carregando">(assinarEscolha, lerEscolha, () => "carregando");
  const boasVindasFeita = useSyncExternalStore(
    assinarBoasVindas,
    () => document.documentElement.hasAttribute("data-welcomed"),
    () => false,
  );
  const [fase, setFase] = useState<Fase>("pergunta");
  const [mordidas, setMordidas] = useState(0);
  const barraRef = useRef<HTMLElement>(null);
  const biscoitosRef = useRef<(HTMLDivElement | null)[]>([]);
  const ranhuraRef = useRef<HTMLDivElement>(null);
  const lixoRef = useRef<HTMLDivElement>(null);
  const tampaRef = useRef<SVGGElement>(null);

  const visivel = boasVindasFeita && salvo !== "carregando" && fase !== "fim" && (salvo === null || fase !== "pergunta");

  useEffect(() => {
    if (!visivel) return;
    const barra = barraRef.current;
    if (!barra) return;
    const raiz = document.documentElement;
    const medir = () => raiz.style.setProperty("--barra-cookies", `${barra.offsetHeight}px`);
    const observador = new ResizeObserver(medir);
    observador.observe(barra);
    medir();
    return () => {
      observador.disconnect();
      raiz.style.removeProperty("--barra-cookies");
    };
  }, [visivel]);

  useEffect(() => {
    if (fase !== "aceitando") return;
    let passo = 0;
    const intervalo = setInterval(() => {
      passo += 1;
      setMordidas(passo);
      if (passo >= TOTAL_MORDIDAS) clearInterval(intervalo);
    }, PASSO_MORDIDA_MS);
    return () => clearInterval(intervalo);
  }, [fase]);

  useEffect(() => {
    if (mordidas < TOTAL_MORDIDAS) return;
    const espera = setTimeout(() => setFase("fim"), 700);
    return () => clearTimeout(espera);
  }, [mordidas]);

  useEffect(() => {
    if (fase !== "recusando") return;
    let cancelado = false;
    const tampa = tampaRef.current;
    const lixo = lixoRef.current;
    const ranhura = ranhuraRef.current;
    const animacoes: { stop: () => void }[] = [];

    const esperar = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

    const jogar = async () => {
      if (!lixo || !ranhura) return;
      tampa?.toggleAttribute("data-aberta", true);
      const alvo = ranhura.getBoundingClientRect();
      const alvoX = alvo.left + alvo.width / 2;
      const alvoY = alvo.top + 15;

      await Promise.all(
        biscoitosRef.current.map(async (el, i) => {
          if (!el) return;
          const origem = el.getBoundingClientRect();
          const dx = alvoX - (origem.left + origem.width / 2);
          const dy = alvoY - (origem.top + origem.height / 2);
          const voo = animate(
            el,
            {
              x: [0, dx],
              y: [0, -38, dy],
              rotate: [0, 300 + i * 60],
              scale: [1, 0.55],
              opacity: [1, 1, 0],
            },
            {
              delay: 0.35 + i * 0.24,
              duration: 0.6,
              x: { duration: 0.6, ease: "linear" },
              y: { duration: 0.6, times: [0, 0.42, 1], ease: ["easeOut", "easeIn"] },
              rotate: { duration: 0.6, ease: "linear" },
              scale: { duration: 0.6, ease: "easeIn" },
              opacity: { duration: 0.6, times: [0, 0.8, 1], ease: "linear" },
            },
          );
          animacoes.push(voo);
          await voo;
          if (cancelado) return;
          animacoes.push(animate(lixo, { scale: [1, 1.14, 1] }, { duration: 0.2 }));
        }),
      );
      if (cancelado) return;
      await esperar(250);
      tampa?.removeAttribute("data-aberta");
      await esperar(650);
      if (!cancelado) setFase("fim");
    };

    jogar();

    return () => {
      cancelado = true;
      animacoes.forEach((a) => a.stop());
    };
  }, [fase]);

  const escolher = (escolha: Escolha) => {
    if (fase !== "pergunta") return;
    salvarEscolha(escolha);
    setFase(escolha === "aceitos" ? "aceitando" : "recusando");
  };

  const texto = fase === "aceitando" ? cookies.aceitos : fase === "recusando" ? cookies.recusados : cookies.pergunta;
  const ocupado = fase !== "pergunta";

  return (
    <AnimatePresence>
      {visivel && (
        <motion.section
          ref={barraRef}
          key="cookies"
          aria-label={cookies.rotulo}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.55, ease, delay: fase === "pergunta" ? 0.4 : 0 }}
          className="fixed inset-x-0 bottom-0 z-[46] border-t border-line bg-glass"
        >
          <div className="mx-auto flex w-full max-w-[1064px] flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
            <div aria-hidden className="flex h-8 shrink-0 items-center">
              <div className="flex gap-1.5">
                {Array.from({ length: TOTAL_BISCOITOS }, (_, i) => (
                  <div
                    key={i}
                    ref={(el) => {
                      biscoitosRef.current[i] = el;
                    }}
                  >
                    <Biscoito
                      estado={fase === "aceitando" ? Math.min(Math.max(mordidas - i * MORDIDAS_POR_BISCOITO, 0), MORDIDAS_POR_BISCOITO) : 0}
                    />
                  </div>
                ))}
              </div>
              <div
                ref={ranhuraRef}
                className={cn(
                  "ml-10 h-8 w-7 transition-[opacity,translate] duration-300 ease-out",
                  fase === "recusando" ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                )}
              >
                <div ref={lixoRef} className="size-full">
                  <Lixeira tampaRef={tampaRef} />
                </div>
              </div>
            </div>

            <p aria-live="polite" className="min-w-0 flex-1 text-[15px] leading-snug">
              {texto}
            </p>

            <div className="flex gap-2.5">
              <button
                type="button"
                disabled={ocupado}
                onClick={() => escolher("recusados")}
                className="h-10 flex-1 cursor-pointer rounded-full border border-line px-5 text-sm font-medium transition-colors hover:bg-chip disabled:pointer-events-none disabled:opacity-40 sm:flex-none"
              >
                {cookies.recusar}
              </button>
              <button
                type="button"
                disabled={ocupado}
                onClick={() => escolher("aceitos")}
                className="h-10 flex-1 cursor-pointer rounded-full bg-fg px-5 text-sm font-medium text-on-fg transition-opacity hover:opacity-80 disabled:pointer-events-none disabled:opacity-40 sm:flex-none"
              >
                {cookies.aceitar}
              </button>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
