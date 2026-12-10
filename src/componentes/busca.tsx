"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { search } from "@/content/site";
import { buscar, type Trecho } from "@/lib/busca";
import { cn } from "@/lib/cn";

function Destaques({ partes }: { partes: Trecho[] }) {
  return partes.map((parte, i) =>
    parte.destaque ? (
      <mark key={i} className="rounded-[3px] bg-fg px-0.5 text-on-fg">
        {parte.texto}
      </mark>
    ) : (
      <span key={i}>{parte.texto}</span>
    ),
  );
}

export function CampoDeBusca({ className }: { className?: string }) {
  const [consulta, setConsulta] = useState("");
  const [ativo, setAtivo] = useState(0);
  const [focado, setFocado] = useState(false);
  const campo = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const idLista = useId();

  const resultados = useMemo(() => buscar(consulta), [consulta]);
  const aberto = focado && consulta.trim().length > 0;

  useEffect(() => {
    const focarComBarra = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable='true']")) return;
      e.preventDefault();
      campo.current?.focus();
    };
    window.addEventListener("keydown", focarComBarra);
    return () => window.removeEventListener("keydown", focarComBarra);
  }, []);

  useEffect(() => {
    lista.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [ativo, resultados]);

  const limpar = () => {
    setConsulta("");
    setAtivo(0);
    campo.current?.blur();
  };

  const aoTeclar = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      limpar();
      return;
    }
    if (!resultados.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const passo = e.key === "ArrowDown" ? 1 : -1;
      setAtivo((i) => (i + passo + resultados.length) % resultados.length);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      lista.current?.querySelector<HTMLAnchorElement>('[aria-selected="true"]')?.click();
    }
  };

  return (
    <div className={cn("relative", className)}>
      <label className="flex h-11 w-full cursor-text items-center gap-2.5 rounded-full border border-line px-4 text-fg-muted transition-colors focus-within:border-fg-muted hover:bg-chip">
        <Search size={16} strokeWidth={2} aria-hidden className="shrink-0" />
        <input
          ref={campo}
          type="text"
          value={consulta}
          onChange={(e) => {
            setConsulta(e.target.value);
            setAtivo(0);
          }}
          onFocus={() => setFocado(true)}
          onBlur={() => setFocado(false)}
          onKeyDown={aoTeclar}
          role="combobox"
          aria-expanded={aberto}
          aria-controls={idLista}
          aria-activedescendant={aberto && resultados.length ? `${idLista}-${ativo}` : undefined}
          aria-autocomplete="list"
          aria-keyshortcuts="/"
          aria-label={search.label}
          autoComplete="off"
          spellCheck={false}
          placeholder={search.placeholder}
          className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-fg outline-none! placeholder:text-fg-muted"
        />
      </label>

      <AnimatePresence>
        {aberto && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            onMouseDown={(e) => e.preventDefault()}
            className="absolute top-full left-0 z-10 mt-2 w-[min(440px,calc(100vw-2.5rem))] overflow-hidden rounded-[18px] border border-line bg-bg-elevated shadow-soft"
          >
            {resultados.length ? (
              <ul
                ref={lista}
                id={idLista}
                role="listbox"
                data-lenis-prevent
                className="no-scrollbar max-h-[min(60vh,420px)] overflow-y-auto p-1.5"
              >
                {resultados.map((resultado, i) => (
                  <li key={`${resultado.entrada.href}-${i}`} role="presentation">
                    <a
                      id={`${idLista}-${i}`}
                      role="option"
                      aria-selected={i === ativo}
                      href={resultado.entrada.href}
                      tabIndex={-1}
                      onClick={limpar}
                      onMouseMove={() => setAtivo(i)}
                      className={cn("flex flex-col gap-0.5 rounded-[12px] px-3 py-2.5 transition-colors", i === ativo && "bg-chip")}
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="min-w-0 font-display text-[15px] leading-5 font-semibold tracking-[-0.01em]">
                          <Destaques partes={resultado.titulo} />
                        </span>
                        <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-fg-muted uppercase">
                          {resultado.entrada.secao}
                        </span>
                      </span>
                      <span className="line-clamp-2 text-[13px] leading-5 text-fg-muted">
                        <Destaques partes={resultado.trecho} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p id={idLista} className="px-4 py-4 text-sm text-fg-muted">
                {search.empty} “{consulta.trim()}”. {search.emptyHint}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="sr-only" role="status">
        {aberto ? `${resultados.length} resultados` : ""}
      </p>
    </div>
  );
}
