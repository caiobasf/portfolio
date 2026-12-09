"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { Busca } from "@/componentes/busca";
import { CartaoMenu } from "@/componentes/cartao-menu";
import { AlternarTema } from "@/componentes/alternar-tema";
import { nav, search } from "@/content/site";

const FOLGA_DA_HERO_PX = 100;

const estaNaHero = () => {
  const hero = document.getElementById("inicio");
  return hero ? window.scrollY < hero.offsetHeight - FOLGA_DA_HERO_PX : true;
};

const acompanharRolagem = (aviso: () => void) => {
  window.addEventListener("scroll", aviso, { passive: true });
  window.addEventListener("resize", aviso);
  return () => {
    window.removeEventListener("scroll", aviso);
    window.removeEventListener("resize", aviso);
  };
};
const naoSaiuNoServidor = () => true;

const transicao =
  "transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";

export function Cabecalho() {
  const naHero = useSyncExternalStore(acompanharRolagem, estaNaHero, naoSaiuNoServidor);
  const [menuAberto, setMenuAberto] = useState(false);
  const [buscaAberta, setBuscaAberta] = useState(false);
  const fecharBusca = useCallback(() => setBuscaAberta(false), []);

  useEffect(() => {
    const fecharForaDaHero = () => {
      if (!estaNaHero()) setMenuAberto(false);
    };
    window.addEventListener("scroll", fecharForaDaHero, { passive: true });
    return () => window.removeEventListener("scroll", fecharForaDaHero);
  }, []);

  useEffect(() => {
    const abrirComBarra = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable='true']")) return;
      e.preventDefault();
      setBuscaAberta(true);
    };
    window.addEventListener("keydown", abrirComBarra);
    return () => window.removeEventListener("keydown", abrirComBarra);
  }, []);

  return (
    <>
      <header
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-50",
          transicao,
          !naHero && "invisible -translate-y-4 opacity-0",
        )}
      >
        <div className="relative flex items-start justify-between gap-4 px-5 pt-4 md:px-10 md:pt-6">
          <div className="flex h-[52px] items-center lg:h-11">
            <button
              type="button"
              onClick={() => setBuscaAberta(true)}
              aria-label={search.label}
              aria-keyshortcuts="/"
              className="pointer-events-auto inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-line px-4 text-[15px] font-medium text-fg-muted transition-colors hover:bg-chip hover:text-fg"
            >
              <Search size={16} strokeWidth={2} aria-hidden />
              {search.trigger}
              <kbd className="hidden rounded border border-line px-1.5 font-mono text-[11px] leading-5 sm:inline">/</kbd>
            </button>
          </div>

          <nav
            aria-label="Seções"
            className="pointer-events-auto absolute top-4 left-1/2 hidden h-[44px] -translate-x-1/2 items-center md:top-6 lg:flex"
          >
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex h-10 items-center rounded px-4 text-[15px] font-medium text-fg-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative flex h-[52px] items-center lg:h-11">
            <div className="pointer-events-auto hidden items-center gap-3 lg:flex">
              <AlternarTema />
              <a
                href="#sobre"
                aria-label="Conheça mais sobre mim"
                className="size-11 shrink-0 overflow-hidden rounded-full border border-line transition-opacity duration-150 hover:opacity-80"
              >
                <img
                  src="/fotos/caio-perfil.webp"
                  alt=""
                  width={176}
                  height={176}
                  draggable={false}
                  className="size-full object-cover"
                />
              </a>
            </div>

            <div className="relative size-[52px] lg:hidden">
              <CartaoMenu open={menuAberto} onOpenChange={setMenuAberto} />
            </div>
          </div>
        </div>
      </header>

      <Busca aberta={buscaAberta} aoFechar={fecharBusca} />
    </>
  );
}
