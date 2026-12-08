"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { cookies } from "@/content/site";
import { cn } from "@/lib/cn";

type Escolha = "aceitos" | "recusados";
type Fase = "pergunta" | "aceitando" | "recusando" | "fim";

const CHAVE = "cookies";
const EVENTO = "cookies-escolha";
const EVENTO_REDEFINIR = "cookies-redefinir";
const TOTAL_BISCOITOS = 3;
const MORDIDAS_POR_BISCOITO = 4;
const ATRASO_DA_ENTRADA_MS = 400;
const INICIO_MS = 650;
const PASSO_MORDIDA_MS = 180;
const DURACAO_MORDIDA_MS = 300;
const FIM_DA_MASTIGACAO_MS =
  INICIO_MS + (TOTAL_BISCOITOS * MORDIDAS_POR_BISCOITO - 1) * PASSO_MORDIDA_MS + DURACAO_MORDIDA_MS + 450;
const ease = [0.76, 0, 0.24, 1] as const;

type Ponto = { x: number; y: number };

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
  mordida(-40, 14.5, 4.8),
  mordida(40, 12.5, 6.6),
  mordida(200, 8, 8),
  [{ cx: 16, cy: 16, r: 19, graus: 90 }],
];

const MIGALHAS = [
  { alcance: 9, desvio: -6, queda: 12 },
  { alcance: 14, desvio: 0, queda: 18 },
  { alcance: 19, desvio: 6, queda: 24 },
];

type Variante = {
  ruido: number[];
  giro: number;
  chips: [number, number, number, number, number][];
  pintas: [number, number][];
};

const VARIANTES: Variante[] = [
  {
    ruido: [0.4, -0.5, 0.6, -0.2, 0.5, -0.6, 0.3, -0.4, 0.6, -0.3, 0.2, -0.5, 0.5, -0.2],
    giro: -8,
    chips: [
      [10.5, 11, 2.3, 1.7, 20],
      [20.5, 9.5, 1.8, 1.4, -30],
      [21.5, 19.5, 2.4, 1.8, 40],
      [11.5, 21, 1.9, 1.5, -15],
      [16, 15.5, 1.5, 1.2, 10],
    ],
    pintas: [
      [15, 7.5],
      [25, 14],
      [7.5, 16.5],
      [17, 25],
      [13, 12.5],
      [24, 22],
    ],
  },
  {
    ruido: [-0.5, 0.5, -0.3, 0.6, -0.6, 0.2, -0.4, 0.5, -0.2, 0.6, -0.5, 0.3, -0.6, 0.4],
    giro: 7,
    chips: [
      [12, 9.5, 2, 1.5, -25],
      [21, 12, 2.4, 1.8, 35],
      [9.5, 18.5, 2.2, 1.6, 15],
      [18.5, 22, 1.8, 1.4, -40],
      [15.5, 16, 1.4, 1.1, 0],
      [23, 20, 1.2, 1, 25],
    ],
    pintas: [
      [17, 7],
      [7.5, 12],
      [25, 16.5],
      [13.5, 25],
      [20, 17],
    ],
  },
  {
    ruido: [0.2, 0.6, -0.4, 0.3, -0.6, 0.5, -0.2, 0.4, -0.5, 0.6, -0.3, 0.2, 0.5, -0.6],
    giro: -3,
    chips: [
      [11, 13, 2.4, 1.8, 30],
      [19.5, 8.5, 1.7, 1.3, -20],
      [20, 17.5, 2, 1.5, -35],
      [14, 22, 2.2, 1.6, 20],
      [24, 22.5, 1.1, 0.9, 0],
      [9, 21, 1.1, 0.9, 40],
    ],
    pintas: [
      [14, 7.5],
      [24.5, 12.5],
      [7.5, 18],
      [19, 24.5],
      [15.5, 15.5],
      [11, 9],
    ],
  },
];

function corpoDoBiscoito(ruido: number[]) {
  const n = ruido.length;
  const pontos: Ponto[] = ruido.map((d, i) => {
    const angulo = (i / n) * Math.PI * 2;
    return { x: 16 + Math.cos(angulo) * (13.7 + d), y: 16 + Math.sin(angulo) * (13.7 + d) };
  });
  const meio = (a: Ponto, b: Ponto) => `${((a.x + b.x) / 2).toFixed(2)} ${((a.y + b.y) / 2).toFixed(2)}`;
  let d = `M${meio(pontos[n - 1], pontos[0])}`;
  for (let i = 0; i < n; i++) {
    const atual = pontos[i];
    d += `Q${atual.x.toFixed(2)} ${atual.y.toFixed(2)} ${meio(atual, pontos[(i + 1) % n])}`;
  }
  return `${d}Z`;
}

const CORPOS = VARIANTES.map((v) => corpoDoBiscoito(v.ruido));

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

export function redefinirEscolhaDeCookies() {
  try {
    localStorage.removeItem(CHAVE);
  } catch {}
  window.dispatchEvent(new Event(EVENTO_REDEFINIR));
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

function Biscoito({ indice, comendo }: { indice: number; comendo: boolean }) {
  const id = useId();
  const v = VARIANTES[indice];
  const primeiraMordida = indice * MORDIDAS_POR_BISCOITO;

  return (
    <div
      className={cn("relative size-11", comendo && "biscoito-mastigando")}
      style={
        {
          "--inicio": `${INICIO_MS + primeiraMordida * PASSO_MORDIDA_MS}ms`,
          "--passo": `${PASSO_MORDIDA_MS}ms`,
        } as React.CSSProperties
      }
    >
      <svg viewBox="0 0 32 32" className="size-full" style={{ rotate: `${v.giro}deg` }} aria-hidden>
        <defs>
          <mask id={id}>
            <rect width="32" height="32" fill="white" />
            {MORDIDAS.slice(0, MORDIDAS_POR_BISCOITO).map((circulos, k) =>
              circulos.map((c, j) => (
                <circle
                  key={`${k}-${j}`}
                  cx={c.cx}
                  cy={c.cy}
                  r={c.r}
                  fill="black"
                  className="mordida-circulo"
                  style={
                    {
                      "--atraso": `${INICIO_MS + (primeiraMordida + k) * PASSO_MORDIDA_MS}ms`,
                      "--duracao": `${DURACAO_MORDIDA_MS}ms`,
                    } as React.CSSProperties
                  }
                />
              )),
            )}
          </mask>
        </defs>
        <g mask={`url(#${id})`}>
          <path d={CORPOS[indice]} className="fill-fg" />
          <circle
            cx="16"
            cy="16"
            r="11.2"
            fill="none"
            strokeWidth="0.7"
            strokeDasharray="1.6 2"
            strokeLinecap="round"
            className="stroke-bg opacity-25"
          />
          <path
            d="M6.6 12.6A10.6 10.6 0 0 1 13 6"
            fill="none"
            strokeWidth="1.1"
            strokeLinecap="round"
            className="stroke-bg opacity-35"
          />
          {v.pintas.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="0.55" className="fill-bg opacity-60" />
          ))}
          {v.chips.map(([x, y, rx, ry, giro], i) => (
            <g key={i} transform={`rotate(${giro} ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} className="fill-bg" />
              <ellipse cx={x - rx * 0.35} cy={y - ry * 0.35} rx={rx * 0.32} ry={ry * 0.28} className="fill-fg opacity-40" />
            </g>
          ))}
        </g>
      </svg>
      {comendo &&
        MORDIDAS.slice(0, MORDIDAS_POR_BISCOITO).flatMap((circulos, k) => {
          const centro = circulos[Math.min(1, circulos.length - 1)];
          const rad = (centro.graus * Math.PI) / 180;
          return MIGALHAS.map((m, i) => (
            <span
              key={`${k}-${i}`}
              aria-hidden
              className="migalha absolute size-[3px] rounded-full bg-fg"
              style={
                {
                  left: `${(centro.cx / 32) * 100}%`,
                  top: `${(centro.cy / 32) * 100}%`,
                  "--mx": `${Math.cos(rad) * m.alcance + m.desvio}px`,
                  "--my": `${Math.sin(rad) * m.alcance + m.queda}px`,
                  "--atraso": `${INICIO_MS + (primeiraMordida + k) * PASSO_MORDIDA_MS + 40 * i}ms`,
                } as React.CSSProperties
              }
            />
          ));
        })}
    </div>
  );
}

function Confirmacao({ tipo }: { tipo: Escolha }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
      {tipo === "aceitos" ? (
        <>
          <g transform="translate(5.5 11.5) rotate(45)">
            <rect className="traco" y="-1.2" width="5.6" height="2.4" rx="1.2" />
          </g>
          <g transform="translate(9.46 15.46) rotate(-44)">
            <rect className="traco traco-2" y="-1.2" width="11.6" height="2.4" rx="1.2" />
          </g>
        </>
      ) : (
        <>
          <g transform="translate(6.3 6.3) rotate(45)">
            <rect className="traco" y="-1.2" width="14.4" height="2.4" rx="1.2" />
          </g>
          <g transform="translate(17.7 6.3) rotate(135)">
            <rect className="traco traco-2" y="-1.2" width="14.4" height="2.4" rx="1.2" />
          </g>
        </>
      )}
    </svg>
  );
}

function Lixeira({ tampaRef }: { tampaRef: React.RefObject<SVGGElement | null> }) {
  return (
    <svg
      viewBox="0 0 28 32"
      className="size-full overflow-visible"
      aria-hidden
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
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
  const barraRef = useRef<HTMLElement>(null);
  const biscoitosRef = useRef<(HTMLDivElement | null)[]>([]);
  const ranhuraRef = useRef<HTMLDivElement>(null);
  const lixoRef = useRef<HTMLDivElement>(null);
  const tampaRef = useRef<SVGGElement>(null);
  const caixaRef = useRef<HTMLDivElement>(null);
  const botaoEscolhidoRef = useRef<HTMLButtonElement>(null);
  const espacoRef = useRef<HTMLDivElement>(null);

  const visivel = boasVindasFeita && salvo !== "carregando" && fase !== "fim" && (salvo === null || fase !== "pergunta");

  useEffect(() => {
    if (!visivel) return;
    const barra = barraRef.current;
    if (!barra) return;
    const raiz = document.documentElement;
    const medir = () => raiz.style.setProperty("--barra-cookies", `${barra.offsetHeight}px`);
    const observador = new ResizeObserver(medir);
    const espera = setTimeout(() => {
      observador.observe(barra);
      medir();
    }, ATRASO_DA_ENTRADA_MS);
    return () => {
      clearTimeout(espera);
      observador.disconnect();
      raiz.style.removeProperty("--barra-cookies");
    };
  }, [visivel]);

  useEffect(() => {
    const reiniciar = () => setFase("pergunta");
    window.addEventListener(EVENTO_REDEFINIR, reiniciar);
    return () => window.removeEventListener(EVENTO_REDEFINIR, reiniciar);
  }, []);

  useEffect(() => {
    if (fase !== "aceitando" && fase !== "recusando") return;
    const botao = botaoEscolhidoRef.current;
    const caixa = caixaRef.current;
    if (!botao || !caixa) return;
    const espaco = espacoRef.current;
    const origem = botao.getBoundingClientRect();
    const destino = espaco && espaco.offsetParent !== null ? espaco.getBoundingClientRect() : caixa.getBoundingClientRect();
    const dx = destino.left + destino.width / 2 - (origem.left + origem.width / 2);
    const voo = animate(
      botao,
      { x: [0, dx], scale: [1, 1.1, 1] },
      {
        x: { duration: 0.85, delay: 0.2, ease: [0.65, 0, 0.35, 1] },
        scale: { duration: 0.45, delay: 0.05, ease: "easeOut", times: [0, 0.4, 1] },
      },
    );
    return () => voo.stop();
  }, [fase]);

  useEffect(() => {
    if (fase !== "aceitando") return;
    const espera = setTimeout(() => setFase("fim"), FIM_DA_MASTIGACAO_MS);
    return () => clearTimeout(espera);
  }, [fase]);

  useEffect(() => {
    if (fase !== "recusando") return;
    let cancelado = false;
    const tampa = tampaRef.current;
    const lixo = lixoRef.current;
    const ranhura = ranhuraRef.current;
    const animacoes: { stop: () => void }[] = [];
    const temporizadores: ReturnType<typeof setTimeout>[] = [];

    const esperar = (ms: number) =>
      new Promise<void>((resolve) => {
        temporizadores.push(setTimeout(resolve, ms));
      });

    const quicar = () => {
      if (!lixo) return;
      animacoes.push(
        animate(lixo, { scaleX: [1, 1.12, 0.96, 1], scaleY: [1, 0.84, 1.06, 1] }, { duration: 0.42, ease: "easeOut" }),
      );
    };

    const jogar = async () => {
      if (!lixo || !ranhura) return;
      await esperar(INICIO_MS + 150);
      if (cancelado) return;
      tampa?.toggleAttribute("data-aberta", true);
      await esperar(450);
      if (cancelado) return;

      const alvo = ranhura.getBoundingClientRect();
      const alvoX = alvo.left + alvo.width / 2;
      const alvoY = alvo.top + alvo.height * 0.55;
      const duracao = 0.85;
      const tempos = [0, 0.14, 0.52, 1];

      await Promise.all(
        biscoitosRef.current.map(async (el, i) => {
          if (!el) return;
          const origem = el.getBoundingClientRect();
          const dx = alvoX - (origem.left + origem.width / 2);
          const dy = alvoY - (origem.top + origem.height / 2);
          const atraso = i * 0.2;
          const faixa = (ease: unknown) => ({ duration: duracao, delay: atraso, times: tempos, ease });

          animacoes.push(
            animate(
              el,
              {
                x: [0, 0, dx * 0.442, dx],
                y: [0, 5, -64, dy],
                rotate: [0, 0, 150 + i * 30, 330 + i * 50],
                scale: [1, 1, 1, 0.5],
                opacity: [1, 1, 1, 0],
                scaleX: [1, 1.14, 0.96, 1],
                scaleY: [1, 0.74, 1.1, 1],
              },
              {
                x: faixa("linear"),
                y: faixa(["easeInOut", "easeOut", "easeIn"]),
                rotate: faixa("linear"),
                scale: faixa("easeIn"),
                opacity: faixa("easeIn"),
                scaleX: faixa("easeOut"),
                scaleY: faixa("easeOut"),
              } as never,
            ),
          );

          await esperar((atraso + duracao * 0.9) * 1000);
          if (cancelado) return;
          quicar();
        }),
      );
      if (cancelado) return;
      await esperar(380);
      if (cancelado) return;
      tampa?.removeAttribute("data-aberta");
      await esperar(500);
      if (cancelado) return;
      animacoes.push(animate(ranhura, { opacity: [1, 0], y: [0, 8], scale: [1, 0.8] }, { duration: 0.35, ease: "easeIn" }));
      await esperar(550);
      if (!cancelado) setFase("fim");
    };

    jogar();

    return () => {
      cancelado = true;
      temporizadores.forEach(clearTimeout);
      animacoes.forEach((a) => a.stop());
    };
  }, [fase]);

  const escolher = (escolha: Escolha) => {
    if (fase !== "pergunta") return;
    salvarEscolha(escolha);
    setFase(escolha === "aceitos" ? "aceitando" : "recusando");
  };

  const ocupado = fase !== "pergunta";
  const legenda = fase === "aceitando" ? cookies.aceitos : fase === "recusando" ? cookies.recusados : "";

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
          transition={{ duration: 0.55, ease, delay: fase === "pergunta" ? ATRASO_DA_ENTRADA_MS / 1000 : 0 }}
          className="fixed inset-x-0 bottom-0 z-[46] border-t border-line bg-glass"
        >
          <div
            ref={caixaRef}
            className="relative mx-auto flex w-full max-w-[1064px] flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
          >
            <div className="flex min-w-0 flex-1 items-center">
              <div
                aria-hidden={ocupado || undefined}
                className={cn(
                  "flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3 transition-[opacity,transform] duration-300 ease-out",
                  ocupado && "pointer-events-none -translate-y-2 opacity-0",
                )}
              >
                <div className="min-w-[220px] flex-1">
                  <p className="text-[15px] leading-snug font-medium">{cookies.pergunta}</p>
                  <p className="mt-1 text-[13px] leading-snug text-fg-muted">{cookies.info}</p>
                </div>
                <Link
                  href="/privacidade"
                  tabIndex={ocupado ? -1 : undefined}
                  className="inline-flex h-8 shrink-0 items-center rounded-full border border-line px-3.5 text-[13px] font-medium transition-colors hover:bg-chip"
                >
                  {cookies.definicoes}
                </Link>
              </div>
            </div>

            <p aria-live="polite" className="sr-only">
              {legenda}
            </p>

            {ocupado && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-5 top-4 bottom-[72px] flex flex-col items-center justify-center gap-3 sm:bottom-4 sm:flex-row sm:gap-6"
              >
                <div className="entra-esquerda flex items-center gap-5">
                  <div className="flex shrink-0 gap-2">
                    {Array.from({ length: TOTAL_BISCOITOS }, (_, i) => (
                      <div
                        key={i}
                        ref={(el) => {
                          biscoitosRef.current[i] = el;
                        }}
                      >
                        <Biscoito indice={i} comendo={fase === "aceitando"} />
                      </div>
                    ))}
                  </div>
                  {fase === "recusando" && (
                    <div ref={ranhuraRef} className="lixeira-entra h-12 w-11 shrink-0">
                      <div ref={lixoRef} className="size-full">
                        <Lixeira tampaRef={tampaRef} />
                      </div>
                    </div>
                  )}
                </div>
                <p className="entra-centro text-center text-[15px] leading-snug font-medium sm:whitespace-nowrap">
                  {legenda}
                </p>
                <div ref={espacoRef} className="hidden h-10 w-24 shrink-0 sm:block" />
              </div>
            )}

            <div className="relative z-10 flex shrink-0 gap-2.5">
              {(["recusados", "aceitos"] as const).map((qual) => {
                const escolhido = ocupado && (qual === "aceitos") === (fase === "aceitando");
                const rotulo = qual === "aceitos" ? cookies.aceitar : cookies.recusar;
                return (
                  <button
                    key={qual}
                    ref={escolhido ? botaoEscolhidoRef : undefined}
                    type="button"
                    disabled={ocupado}
                    aria-label={escolhido ? rotulo : undefined}
                    onClick={() => escolher(qual)}
                    className={cn(
                      "relative h-10 min-w-24 flex-1 cursor-pointer rounded-full px-5 text-sm font-medium transition-[opacity,scale,background-color] duration-300 sm:flex-none",
                      qual === "aceitos"
                        ? "bg-fg text-on-fg hover:opacity-80"
                        : "border border-line text-fg hover:bg-chip",
                      ocupado && "pointer-events-none",
                      ocupado && !escolhido && "scale-90 opacity-0",
                      escolhido && "opacity-100",
                    )}
                  >
                    <span className={cn("transition-opacity duration-150", escolhido && "opacity-0")}>{rotulo}</span>
                    {escolhido && (
                      <span aria-hidden className="absolute inset-0 grid place-items-center">
                        <Confirmacao tipo={qual} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
