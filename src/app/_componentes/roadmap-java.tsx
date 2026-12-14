"use client";

import { useRef, useState } from "react";
import type { Fase, Roadmap, Topico } from "@/content/site";
import { cn } from "@/lib/cn";

type Rotulos = {
  expandAll: string;
  collapseAll: string;
  zoomIn: string;
  zoomOut: string;
  fit: string;
};

type Lado = "esquerda" | "direita";

const ZOOM_MINIMO = 0.5;
const ZOOM_MAXIMO = 1.5;
const ZOOM_PASSO = 0.1;
const LARGURA_BASE = 1100;

const limitar = (valor: number) => Math.min(ZOOM_MAXIMO, Math.max(ZOOM_MINIMO, Math.round(valor * 10) / 10));
const chaveDoTopico = (fase: Fase, lado: Lado, indice: number) => `${fase.numero}-${lado}-${indice}`;
const chavesDaFase = (fase: Fase) => [
  ...fase.esquerda.map((_, i) => chaveDoTopico(fase, "esquerda", i)),
  ...fase.direita.map((_, i) => chaveDoTopico(fase, "direita", i)),
];

function Seta({ aberta, className }: { aberta: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className={cn("size-4 shrink-0 transition-transform duration-200", aberta && "rotate-90", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 3 5 5-5 5" />
    </svg>
  );
}

function CartaoDoTopico({
  id,
  topico,
  lado,
  primeiro,
  ultimo,
  aberto,
  aoAlternar,
}: {
  id: string;
  topico: Topico;
  lado: Lado;
  primeiro: boolean;
  ultimo: boolean;
  aberto: boolean;
  aoAlternar: () => void;
}) {
  const lateral = lado === "esquerda" ? "-right-6" : "-left-6";

  return (
    <li className="relative">
      <div className="relative">
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls={id}
          onClick={aoAlternar}
          className="flex min-h-[46px] w-full items-center justify-between gap-3 rounded-lg border border-line bg-bg px-4 py-2.5 text-left text-[14px] leading-5 font-medium hover:bg-chip"
        >
          <span>{topico.titulo}</span>
          <span className="flex shrink-0 items-center gap-2.5 font-mono text-xs font-normal text-fg-muted">
            {topico.itens.length}
            <Seta aberta={aberto} />
          </span>
        </button>
        <span aria-hidden className={cn("absolute top-1/2 h-px w-6 bg-line", lateral)} />
        {!(primeiro && ultimo) ? (
          <span
            aria-hidden
            className={cn(
              "absolute w-px bg-line",
              lateral,
              primeiro ? "top-1/2 -bottom-3" : ultimo ? "top-[-12px] bottom-1/2" : "top-[-12px] -bottom-3",
            )}
          />
        ) : null}
      </div>

      {aberto ? (
        <ul id={id} className="mt-2 space-y-1.5 rounded-lg bg-chip px-4 py-3 text-[13px] leading-5 text-fg-muted">
          {topico.itens.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span aria-hidden className="mt-[7px] size-1 shrink-0 rounded-full bg-fg-muted" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function ColunaDeTopicos({
  fase,
  lado,
  abertos,
  aoAlternar,
}: {
  fase: Fase;
  lado: Lado;
  abertos: Set<string>;
  aoAlternar: (chave: string) => void;
}) {
  const topicos = fase[lado];

  return (
    <ul className="flex flex-col gap-3 self-center">
      {topicos.map((topico, i) => {
        const chave = chaveDoTopico(fase, lado, i);

        return (
          <CartaoDoTopico
            key={chave}
            id={`roadmap-${chave}`}
            topico={topico}
            lado={lado}
            primeiro={i === 0}
            ultimo={i === topicos.length - 1}
            aberto={abertos.has(chave)}
            aoAlternar={() => aoAlternar(chave)}
          />
        );
      })}
    </ul>
  );
}

function BotaoDeControle({
  rotulo,
  aoClicar,
  desativado,
  children,
}: {
  rotulo: string;
  aoClicar: () => void;
  desativado?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      title={rotulo}
      disabled={desativado}
      onClick={aoClicar}
      className="grid size-9 place-items-center rounded-lg text-fg hover:bg-chip disabled:opacity-35 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  );
}

const iconeDoControle = {
  viewBox: "0 0 16 16",
  className: "size-4",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function RoadmapJava({ roadmap, rotulos }: { roadmap: Roadmap; rotulos: Rotulos }) {
  const [abertos, setAbertos] = useState<Set<string>>(() => new Set());
  const [zoom, setZoom] = useState(1);
  const area = useRef<HTMLDivElement>(null);

  const todasAsChaves = roadmap.fases.flatMap(chavesDaFase);
  const tudoAberto = todasAsChaves.every((chave) => abertos.has(chave));

  const alternarTopico = (chave: string) =>
    setAbertos((atual) => {
      const proximo = new Set(atual);
      if (!proximo.delete(chave)) proximo.add(chave);
      return proximo;
    });

  const alternarFase = (fase: Fase) =>
    setAbertos((atual) => {
      const chaves = chavesDaFase(fase);
      const proximo = new Set(atual);
      const abrir = !chaves.every((chave) => atual.has(chave));
      chaves.forEach((chave) => (abrir ? proximo.add(chave) : proximo.delete(chave)));
      return proximo;
    });

  const alternarTudo = () => setAbertos(tudoAberto ? new Set() : new Set(todasAsChaves));

  const ajustar = () => {
    const largura = area.current?.clientWidth ?? LARGURA_BASE;
    setZoom(limitar(Math.min(1, largura / LARGURA_BASE)));
  };

  return (
    <div className="mt-5 rounded-3xl border border-line bg-bg-elevated p-4 md:p-9">
      <div className="flex flex-col items-center gap-5">
        <h3 className="text-center font-display text-[clamp(28px,3.4vw,44px)] leading-none font-extrabold tracking-[-0.03em] [font-stretch:118%]">
          {roadmap.name}
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={alternarTudo}
            className="flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium hover:bg-chip"
          >
            <svg {...iconeDoControle}>
              {tudoAberto ? <path d="m4 10 4-4 4 4M4 14l4-4 4 4" /> : <path d="m4 6 4 4 4-4M4 2l4 4 4-4" />}
            </svg>
            {tudoAberto ? rotulos.collapseAll : rotulos.expandAll}
          </button>

          <div role="group" aria-label="Zoom" className="flex items-center rounded-lg border border-line">
            <BotaoDeControle
              rotulo={rotulos.zoomOut}
              desativado={zoom <= ZOOM_MINIMO}
              aoClicar={() => setZoom((atual) => limitar(atual - ZOOM_PASSO))}
            >
              <svg {...iconeDoControle}>
                <path d="M3 8h10" />
              </svg>
            </BotaoDeControle>
            <span aria-live="polite" className="w-12 text-center font-mono text-xs tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <BotaoDeControle
              rotulo={rotulos.zoomIn}
              desativado={zoom >= ZOOM_MAXIMO}
              aoClicar={() => setZoom((atual) => limitar(atual + ZOOM_PASSO))}
            >
              <svg {...iconeDoControle}>
                <path d="M3 8h10M8 3v10" />
              </svg>
            </BotaoDeControle>
          </div>

          <BotaoDeControle rotulo={rotulos.fit} aoClicar={ajustar}>
            <svg {...iconeDoControle}>
              <path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" />
            </svg>
          </BotaoDeControle>
        </div>
      </div>

      <div ref={area} className="mt-10 overflow-x-auto">
        <div style={{ zoom }} className="flex min-w-[1100px] flex-col gap-12">
          {roadmap.fases.map((fase, indice) => {
            const faseAberta = chavesDaFase(fase).every((chave) => abertos.has(chave));
            const primeira = indice === 0;
            const ultima = indice === roadmap.fases.length - 1;

            return (
              <div key={fase.numero} className="grid grid-cols-[minmax(0,1fr)_200px_minmax(0,1fr)] gap-x-12">
                <ColunaDeTopicos fase={fase} lado="esquerda" abertos={abertos} aoAlternar={alternarTopico} />

                <div className="relative flex items-center justify-center">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-1/2 w-px -translate-x-1/2 bg-line",
                      primeira ? "top-1/2" : "top-0",
                      ultima ? "bottom-1/2" : "-bottom-12",
                    )}
                  />
                  <div className="relative z-10 w-full">
                    <span aria-hidden className="absolute top-1/2 -left-6 h-px w-6 bg-line" />
                    <span aria-hidden className="absolute top-1/2 -right-6 h-px w-6 bg-line" />
                    <button
                      type="button"
                      aria-expanded={faseAberta}
                      onClick={() => alternarFase(fase)}
                      className={cn(
                        "flex min-h-[46px] w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left",
                        faseAberta ? "border-fg bg-fg text-bg" : "border-fg bg-bg-elevated hover:bg-chip",
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "rounded-md px-1.5 py-0.5 font-mono text-xs",
                            faseAberta ? "bg-bg/20" : "bg-chip",
                          )}
                        >
                          {fase.numero}
                        </span>
                        <span className="font-mono text-xs font-medium tracking-[0.14em] uppercase">
                          {fase.nome}
                        </span>
                      </span>
                      <Seta aberta={faseAberta} />
                    </button>
                  </div>
                </div>

                <ColunaDeTopicos fase={fase} lado="direita" abertos={abertos} aoAlternar={alternarTopico} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
