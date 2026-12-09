"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hero } from "@/content/site";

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
      aria-label="Apresentação"
      className="mx-auto flex min-h-dvh w-full max-w-[1320px] flex-col px-5 pt-32 pb-[132px] sm:pt-[150px] sm:pb-[56px] lg:px-12"
    >
      <div className="grid flex-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div className="min-w-0">
          <p className="text-[clamp(18px,1.8vw,24px)] tracking-[-0.01em] text-fg-muted">{hero.greeting}</p>

          <h1 className="mt-3.5 font-display text-[clamp(88px,12.5vw,200px)] leading-[0.9] font-extrabold tracking-[-0.04em] [font-stretch:125%]">
            {hero.name}
          </h1>

          <p className="mt-7 max-w-[34rem] font-display text-[clamp(20px,2.3vw,30px)] leading-[1.3] font-light tracking-[-0.02em] [font-stretch:112%] sm:mt-10">
            {hero.lead} <strong className="font-bold">{hero.leadStrong}</strong>
          </p>
        </div>

        <div ref={moldura} className="will-change-transform lg:justify-self-end">
          <figure className="relative aspect-[2/3] w-[min(76vw,340px)] overflow-hidden rounded-3xl border border-line bg-chip lg:h-[min(62dvh,680px)] lg:w-auto">
            <img
              ref={foto}
              src="/fotos/caio.webp"
              alt="Caio Ferreira de óculos e jaqueta preta e vermelha, olhando para o lado, com prédios iluminados ao fundo à noite"
              width={900}
              height={1350}
              fetchPriority="high"
              draggable={false}
              className="size-full object-cover will-change-transform"
            />
          </figure>
        </div>
      </div>

      <a
        href="#projetos"
        className="mt-12 inline-flex items-center gap-3.5 self-start rounded text-[15px] font-medium transition-opacity duration-150 hover:opacity-65 focus-visible:outline-offset-[6px] sm:gap-[18px] sm:text-base"
      >
        <svg
          viewBox="0 0 22 64"
          aria-hidden
          className="hero-arrow h-14 w-5 fill-none stroke-current stroke-2 sm:h-16 sm:w-[22px]"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 2v58" />
          <path d="m3 52 8 8 8-8" />
        </svg>
        {hero.more}
      </a>
    </section>
  );
}
