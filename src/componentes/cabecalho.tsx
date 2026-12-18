"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { CampoDeBusca } from "@/componentes/busca";
import { CartaoMenu } from "@/componentes/cartao-menu";
import { AlternarTema } from "@/componentes/alternar-tema";
import { nav } from "@/content/site";

const FOLGA_DA_HERO_PX = 100;

const coresDoAnel = ["stroke-google-verde", "stroke-google-amarelo", "stroke-google-vermelho", "stroke-google-azul"];

const estaNaHero = () => {
  const hero = document.getElementById("inicio");
  return hero ? window.scrollY < hero.offsetHeight - FOLGA_DA_HERO_PX : true;
};

export function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [girando, setGirando] = useState(false);

  useEffect(() => {
    const fecharForaDaHero = () => {
      if (!estaNaHero()) setMenuAberto(false);
    };
    window.addEventListener("scroll", fecharForaDaHero, { passive: true });
    return () => window.removeEventListener("scroll", fecharForaDaHero);
  }, []);

  return (
    <>
      <header
        className="pointer-events-none absolute inset-x-0 top-0 z-50"
      >
        <div className="relative mx-auto flex w-full max-w-[1320px] items-start justify-between gap-4 px-5 pt-4 md:px-10 md:pt-6 lg:px-12">
          <CampoDeBusca className="pointer-events-auto mt-1 min-w-0 flex-1 sm:max-w-[280px] sm:flex-none lg:mt-0 lg:w-[280px]" />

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
              <button
                type="button"
                aria-label="Girar o anel da foto"
                onClick={() => setGirando(true)}
                onAnimationEnd={() => setGirando(false)}
                className={cn(
                  "relative grid size-12 shrink-0 cursor-pointer place-items-center rounded-full transition-opacity duration-150 hover:opacity-80",
                  girando && "foto-crescendo",
                )}
              >
                <svg
                  viewBox="0 0 48 48"
                  aria-hidden
                  className={cn("absolute inset-0 size-full rotate-[52deg]", girando && "anel-girando")}
                >
                  {coresDoAnel.map((cor, i) => (
                    <circle
                      key={cor}
                      cx="24"
                      cy="24"
                      r="22.5"
                      pathLength="100"
                      strokeDasharray="21 79"
                      strokeDashoffset={-25 * i}
                      strokeLinecap="round"
                      className={`fill-none stroke-[2.5] ${cor}`}
                    />
                  ))}
                </svg>
                <img
                  src="/fotos/caio-perfil.webp"
                  alt=""
                  width={192}
                  height={192}
                  draggable={false}
                  className="size-[38px] rounded-full object-cover"
                />
              </button>
            </div>

            <div className="relative size-[52px] lg:hidden">
              <CartaoMenu open={menuAberto} onOpenChange={setMenuAberto} />
            </div>
          </div>
        </div>
      </header>

    </>
  );
}
