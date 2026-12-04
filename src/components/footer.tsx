"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { profile, socials, nav } from "@/content/site";
import { ResumeLink } from "@/components/resume-link";
import { scrollToY } from "@/lib/lenis";

const noop = () => () => {};
function useYear() {
  return useSyncExternalStore(noop, () => new Date().getFullYear(), () => 2026);
}

const link = "text-base transition-opacity hover:opacity-60";
const heading = "eyebrow mb-1 text-[11px] tracking-[0.18em]";

export function Footer() {
  const year = useYear();
  const links = [
    { label: "Início", href: "/" },
    ...nav.filter((n) => n.href !== "/sobre"),
    { label: "Contato", href: "/#contato" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto w-full max-w-[1064px] px-5 pt-14">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="min-w-0 flex-[1_1_260px]">
            <p className="font-display text-[22px] font-bold tracking-[-0.02em] [font-stretch:108%]">{profile.name}</p>
            <p className="mt-1.5 text-[15px] text-fg-muted">
              {profile.role} · {profile.location}
            </p>
            <ResumeLink className="mt-5 [&>svg]:size-[15px]">Currículo (PDF)</ResumeLink>
          </div>

          <nav aria-label="Links rápidos" className="flex flex-[0_1_160px] flex-col gap-2.5">
            <p className={heading}>navegação</p>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={link}>
                {l.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Redes" className="flex flex-[0_1_160px] flex-col gap-2.5">
            <p className={heading}>redes</p>
            {socials.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className={link}
              >
                {s.label} ↗
              </a>
            ))}
          </nav>

          <div className="flex flex-[0_1_180px] flex-col gap-2.5">
            <p className={heading}>extras</p>
            <button type="button" onClick={() => scrollToY(0)} className={`${link} cursor-pointer text-left`}>
              Voltar ao topo ↑
            </button>
            <p className="text-sm leading-normal text-fg-muted">
              Há um terminal escondido:{" "}
              <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-xs text-fg">ctrl + `</kbd>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-line py-5 font-mono text-xs text-fg-muted">
          <p suppressHydrationWarning>
            © {year} {profile.name}. Todos os direitos reservados.
          </p>
          <p>feito com next.js · archivo, urbanist &amp; geist mono</p>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none mt-2 text-center font-display text-[clamp(72px,13.6vw,200px)] leading-[0.72] font-extrabold tracking-[-0.03em] whitespace-nowrap text-fg opacity-[0.06] select-none [font-stretch:125%]"
      >
        {profile.nickname}
      </div>
    </footer>
  );
}
