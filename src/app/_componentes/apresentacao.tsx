"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hero } from "@/content/site";

const botao =
  "inline-flex h-[60px] min-w-[172px] items-center justify-center rounded-full px-8 text-[15px] font-medium whitespace-nowrap transition-colors duration-200";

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
      <div className="grid flex-1 items-center gap-14 lg:grid-cols-[auto_minmax(0,36rem)] lg:justify-center lg:gap-16 xl:gap-24">
        <div ref={moldura} className="w-fit max-w-full will-change-transform max-lg:order-last lg:justify-self-start">
          <figure className="relative aspect-[3/4] w-[min(80vw,360px)] overflow-hidden rounded-3xl border border-line bg-chip lg:h-[clamp(420px,58dvh,680px)] lg:w-auto">
            <img
              ref={foto}
              src="/fotos/caio.webp"
              alt="Caio Ferreira de óculos e camiseta clara, com cabelo cacheado, olhando para a câmera, com uma parede neutra ao fundo"
              width={863}
              height={1184}
              fetchPriority="high"
              draggable={false}
              className="size-full object-cover will-change-transform"
            />
          </figure>
          <p className="mt-5 w-0 min-w-full font-display text-[clamp(18px,1.6vw,22px)] leading-[1.3] font-light tracking-[-0.01em] [font-stretch:108%]">
            {hero.intro}
          </p>
        </div>

        <div className="min-w-0">
          <h1 className="max-w-[34rem] font-display text-[clamp(34px,3.4vw,60px)] leading-[1.14] font-light tracking-[-0.025em] [font-stretch:112%]">
            {hero.lead} <strong className="font-bold">{hero.leadStrong}</strong>
          </h1>

          <div className="mt-10 flex flex-col items-start gap-3.5">
            <a
              href={hero.primary.href}
              className={`${botao} bg-fg text-on-fg hover:bg-fg-muted focus-visible:outline-offset-4`}
            >
              {hero.primary.label}
            </a>
            <a
              href={hero.secondary.href}
              className={`${botao} border border-line hover:bg-chip focus-visible:outline-offset-4`}
            >
              {hero.secondary.label}
            </a>
          </div>

          <a
            href="#sobre"
            className="group mt-14 inline-flex items-center gap-5 rounded-full text-base font-medium focus-visible:outline-offset-[6px]"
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
      </div>
    </section>
  );
}
