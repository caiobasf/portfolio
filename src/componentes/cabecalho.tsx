"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { scrollToY } from "@/lib/lenis";
import { cn } from "@/lib/cn";
import { Logo } from "@/componentes/logo";
import { CartaoMenu } from "@/componentes/cartao-menu";
import { AlternarTema } from "@/componentes/alternar-tema";
import { nav, profile } from "@/content/site";

const LIMITE_DA_HERO_PX = 80;
const TELA_LARGA = "(min-width: 1024px)";

const acompanharRolagem = (aviso: () => void) => {
  window.addEventListener("scroll", aviso, { passive: true });
  return () => window.removeEventListener("scroll", aviso);
};
const passouDaHero = () => window.scrollY > LIMITE_DA_HERO_PX;
const naoPassouNoServidor = () => false;

const transicao =
  "transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";

export function Cabecalho() {
  const pathname = usePathname();
  const rolou = useSyncExternalStore(acompanharRolagem, passouDaHero, naoPassouNoServidor);
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    const fecharNoTopo = () => {
      if (window.scrollY <= LIMITE_DA_HERO_PX && window.matchMedia(TELA_LARGA).matches) setMenuAberto(false);
    };
    window.addEventListener("scroll", fecharNoTopo, { passive: true });
    return () => window.removeEventListener("scroll", fecharNoTopo);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="relative flex items-start justify-between gap-4 px-5 pt-4 md:px-10 md:pt-6">
        <div className="relative h-[52px] min-w-0">
          <Link
            href="/"
            aria-label={`${profile.nickname} — ir para o início`}
            onClick={() => {
              if (pathname === "/") scrollToY(0);
            }}
            className={cn(
              "pointer-events-auto flex h-[52px] items-center rounded text-fg hover:opacity-70 focus-visible:outline-offset-[6px]",
              transicao,
              !rolou && "invisible -translate-y-2 opacity-0",
            )}
          >
            <Logo className="h-9 w-auto md:h-10" />
          </Link>

          <div
            className={cn(
              "absolute top-0 left-0 flex h-[52px] flex-col justify-center whitespace-nowrap",
              transicao,
              rolou && "invisible translate-y-2 opacity-0",
            )}
          >
            <p className="font-display text-xl leading-6 font-medium tracking-[-0.01em] [font-stretch:108%]">
              {profile.name}
            </p>
          </div>
        </div>

        <nav
          aria-label="Seções"
          className={cn(
            "pointer-events-auto absolute top-4 left-1/2 hidden h-[52px] -translate-x-1/2 items-center md:top-6 lg:flex",
            transicao,
            rolou && "invisible -translate-y-2 opacity-0",
          )}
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

        <div className="relative flex h-[52px] items-center">
          <div
            className={cn(
              "pointer-events-auto absolute right-0 hidden items-center gap-3 lg:flex",
              transicao,
              rolou && "invisible -translate-y-2 opacity-0",
            )}
          >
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

          <div className={cn("relative size-[52px]", transicao, !rolou && "lg:invisible lg:-translate-y-2 lg:opacity-0")}>
            <CartaoMenu open={menuAberto} onOpenChange={setMenuAberto} />
          </div>
        </div>
      </div>
    </header>
  );
}
