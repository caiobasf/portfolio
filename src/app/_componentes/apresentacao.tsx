"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hero, profile, seo } from "@/content/site";
import { NomeRevelado } from "./nome-revelado";

export function Apresentacao() {
  const secao = useRef<HTMLElement>(null);
  const moldura = useRef<HTMLDivElement>(null);
  const foto = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        foto.current,
        { yPercent: -3, scale: 1.1 },
        {
          yPercent: 3,
          scale: 1.1,
          ease: "none",
          scrollTrigger: { trigger: secao.current, start: "top top", end: "bottom top", scrub: true },
        },
      );
      gsap.to(moldura.current, {
        y: -36,
        ease: "none",
        scrollTrigger: { trigger: secao.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: secao, dependencies: [] },
  );

  return (
    <section
      ref={secao}
      id="inicio"
      aria-label="Apresentação"
      className="mx-auto flex min-h-dvh w-full max-w-[1320px] flex-col px-5 pt-32 pb-[132px] sm:pt-[150px] sm:pb-16 lg:px-12"
    >
      <div className="grid flex-1 items-center gap-14 lg:grid-cols-[auto_minmax(0,44rem)] lg:justify-center lg:gap-24 xl:gap-40">
        <div ref={moldura} className="w-fit max-w-full will-change-transform max-lg:order-last lg:justify-self-start">
          <figure className="relative aspect-[3/4] w-[min(80vw,360px)] overflow-hidden rounded-3xl border border-line bg-chip lg:h-[clamp(400px,52dvh,640px)] lg:w-auto">
            <img
              ref={foto}
              src="/fotos/caio.webp"
              alt="Caio Bruno Ferreira (caiobasf), desenvolvedor fullstack, de óculos e jaqueta preta, sorrindo à noite em frente a prédios iluminados"
              width={1125}
              height={1500}
              fetchPriority="high"
              draggable={false}
              className="size-full object-cover will-change-transform"
            />
          </figure>
          <div className="mt-5 flex w-0 min-w-full flex-col items-center text-center">
            <p className="font-display text-[clamp(16px,1.4vw,19px)] leading-[1.3] font-light [font-stretch:108%] text-fg-muted">
              {hero.saudacao}
            </p>
            <NomeRevelado />
            <p className="font-display text-[clamp(16px,1.4vw,19px)] leading-[1.3] font-light [font-stretch:108%]">
              {hero.resumo}
            </p>
          </div>
          <a
            href="#sobre"
            className="group mt-8 inline-flex items-center gap-5 rounded-full text-base font-medium focus-visible:outline-offset-[6px]"
          >
            <span className="grid size-[46px] shrink-0 place-items-center rounded-full border border-line transition-colors duration-200 group-hover:bg-chip">
              <svg
                viewBox="0 0 22 64"
                aria-hidden
                className="hero-arrow h-6 w-[9px] fill-none stroke-current stroke-[3]"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 4v54" />
                <path d="m3 50 8 8 8-8" />
              </svg>
            </span>
            {hero.more}
          </a>
        </div>

        <div className="min-w-0">
          <h1 className="sr-only">
            {seo.displayName} <span aria-hidden>·</span> {seo.handle} <span aria-hidden>·</span> {profile.role}
          </h1>
          <p className="max-w-[44rem] font-display text-[clamp(36px,4vw,72px)] leading-[1.2] font-light tracking-[-0.025em] [font-stretch:112%]">
            {hero.lead} <strong className="font-bold">{hero.leadStrong}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
