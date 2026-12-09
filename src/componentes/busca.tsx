"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { nav, search } from "@/content/site";
import { buscar, type Trecho } from "@/lib/busca";
import { getLenis } from "@/lib/lenis";
import { cn } from "@/lib/cn";

type Opcao = { href: string; titulo: Trecho[]; secao: string; trecho: Trecho[] | null };

const sugestoes: Opcao[] = nav.map((item) => ({
  href: item.href,
  titulo: [{ texto: item.label, destaque: false }],
  secao: search.sections,
  trecho: null,
}));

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

const paginaFoiLiberada = () => document.documentElement.hasAttribute("data-welcomed");

export function Busca({ aberta, aoFechar }: { aberta: boolean; aoFechar: () => void }) {
  const [consulta, setConsulta] = useState("");
  const [ativo, setAtivo] = useState(0);
  const campo = useRef<HTMLInputElement>(null);
  const botaoFechar = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const idLista = useId();

  const opcoes = useMemo<Opcao[]>(() => {
    if (!consulta.trim()) return sugestoes;
    return buscar(consulta).map((r) => ({
      href: r.entrada.href,
      titulo: r.titulo,
      secao: r.entrada.secao,
      trecho: r.trecho,
    }));
  }, [consulta]);

  const fechar = () => {
    if (paginaFoiLiberada()) getLenis()?.start();
    aoFechar();
  };

  useEffect(() => {
    if (!aberta) return;
    const anterior = document.activeElement as HTMLElement | null;
    if (paginaFoiLiberada()) getLenis()?.stop();
    const foco = setTimeout(() => campo.current?.focus(), 60);
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (paginaFoiLiberada()) getLenis()?.start();
        aoFechar();
      }
    };
    window.addEventListener("keydown", aoTeclar);
    return () => {
      clearTimeout(foco);
      window.removeEventListener("keydown", aoTeclar);
      if (paginaFoiLiberada()) getLenis()?.start();
      anterior?.focus?.({ preventScroll: true });
    };
  }, [aberta, aoFechar]);

  useEffect(() => {
    lista.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [ativo, opcoes]);

  const aoDigitar = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConsulta(e.target.value);
    setAtivo(0);
  };

  const aoTeclarNoCampo = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!opcoes.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const passo = e.key === "ArrowDown" ? 1 : -1;
      setAtivo((i) => (i + passo + opcoes.length) % opcoes.length);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      lista.current?.querySelector<HTMLAnchorElement>('[aria-selected="true"]')?.click();
    }
  };

  const prenderFoco = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const noCampo = document.activeElement === campo.current;
    (noCampo ? botaoFechar.current : campo.current)?.focus();
  };

  return (
    <AnimatePresence>
      {aberta && (
        <motion.div
          key="busca"
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label={search.close}
            onClick={fechar}
            className="absolute inset-0 cursor-default bg-scrim"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={search.label}
            onKeyDown={prenderFoco}
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="relative w-full max-w-[680px] overflow-hidden rounded-[22px] border border-line bg-bg-elevated shadow-soft"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search size={18} strokeWidth={2} aria-hidden className="shrink-0 text-fg-muted" />
              <input
                ref={campo}
                value={consulta}
                onChange={aoDigitar}
                onKeyDown={aoTeclarNoCampo}
                role="combobox"
                aria-expanded
                aria-controls={idLista}
                aria-activedescendant={opcoes.length ? `${idLista}-${ativo}` : undefined}
                aria-autocomplete="list"
                autoComplete="off"
                spellCheck={false}
                placeholder={search.placeholder}
                aria-label={search.label}
                className="min-w-0 flex-1 bg-transparent text-base outline-none! placeholder:text-fg-muted"
              />
              <button
                ref={botaoFechar}
                type="button"
                onClick={fechar}
                aria-label={search.close}
                className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-fg-muted transition-colors hover:bg-chip hover:text-fg"
              >
                <X size={16} strokeWidth={2} aria-hidden />
              </button>
            </div>

            {opcoes.length ? (
              <ul
                ref={lista}
                id={idLista}
                role="listbox"
                data-lenis-prevent
                className="no-scrollbar max-h-[min(56vh,460px)] overflow-y-auto p-2"
              >
                {opcoes.map((opcao, i) => (
                  <li key={`${opcao.href}-${i}`} role="presentation">
                    <a
                      id={`${idLista}-${i}`}
                      role="option"
                      aria-selected={i === ativo}
                      href={opcao.href}
                      tabIndex={-1}
                      onClick={fechar}
                      onMouseMove={() => setAtivo(i)}
                      className={cn(
                        "flex flex-col gap-1 rounded-[14px] px-3.5 py-3 transition-colors",
                        i === ativo && "bg-chip",
                      )}
                    >
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="min-w-0 font-display text-[17px] leading-6 font-semibold tracking-[-0.01em] [font-stretch:108%]">
                          <Destaques partes={opcao.titulo} />
                        </span>
                        <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-fg-muted uppercase">
                          {opcao.secao}
                        </span>
                      </span>
                      {opcao.trecho && (
                        <span className="text-sm leading-5 text-fg-muted">
                          <Destaques partes={opcao.trecho} />
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-5 py-8 text-center">
                <p className="text-base font-medium">
                  {search.empty} “{consulta.trim()}”
                </p>
                <p className="mt-1.5 text-sm text-fg-muted">{search.emptyHint}</p>
              </div>
            )}

            <p className="sr-only" role="status">
              {consulta.trim() ? `${opcoes.length} resultados` : ""}
            </p>

            <div className="hidden items-center gap-5 border-t border-line px-4 py-2.5 font-mono text-[11px] text-fg-muted sm:flex">
              <span>↑↓ {search.hints.navigate}</span>
              <span>Enter {search.hints.open}</span>
              <span>Esc {search.hints.close}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
