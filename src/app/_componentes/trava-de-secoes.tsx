"use client";

import { gsap, ScrollTrigger, refreshScrollTriggers, useGSAP } from "@/lib/gsap";

const CONTATO_VISIVEL_ANTES_DA_TRAVA = 0.55;
const RAIO_DO_IMA_PX = 120;

const posicaoAlinhadaComDoca = () => {
  const botao = document.querySelector<HTMLElement>("[data-botao-carreira]");
  const doca = document.querySelector<HTMLElement>("[data-dock]");
  if (!botao || !doca || !window.matchMedia("(min-width: 1024px)").matches) return null;
  const caixa = botao.getBoundingClientRect();
  const barra = parseFloat(document.documentElement.style.getPropertyValue("--barra-cookies")) || 0;
  const centroDoBotao = caixa.top + window.scrollY + caixa.height / 2;
  const centroDaDoca = doca.offsetTop + doca.offsetHeight / 2 - barra;
  return centroDoBotao - centroDaDoca;
};

const docTop = (selector: string) => {
  const el = document.querySelector<HTMLElement>(selector);
  return el ? el.getBoundingClientRect().top + window.scrollY : null;
};

export function TravaDeSecoes() {
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-lock]").forEach((el) => {
        const trigger = el.dataset.lock === "section" ? (el.closest("section") ?? el) : el;
        gsap.fromTo(
          el,
          { y: 70, scale: 0.97, opacity: 0.25 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "clamp(top bottom)",
              end: "clamp(top 40%)",
              scrub: true,
            },
          },
        );
      });

      const master = gsap.timeline({
        scrollTrigger: {
          id: "section-lock",
          start: 0,
          end: () => ScrollTrigger.maxScroll(window),
          snap: {
            snapTo: (value: number, self?: ScrollTrigger) => {
              const max = ScrollTrigger.maxScroll(window);
              const y = value * max;
              const ima = posicaoAlinhadaComDoca();
              if (ima != null && Math.abs(y - ima) <= RAIO_DO_IMA_PX) return Math.min(1, Math.max(0, ima / max));
              if (free && y > free[0] + 1 && y < free[1] - 1) return value;
              const marks = Object.values(master.labels)
                .map((t) => t / master.duration())
                .sort((a, b) => a - b);
              const eps = 1e-6;
              return (self?.direction ?? 1) >= 0
                ? (marks.find((m) => m >= value - eps) ?? 1)
                : ([...marks].reverse().find((m) => m <= value + eps) ?? 0);
            },
            duration: { min: 0.3, max: 0.8 },
            ease: "power2.inOut",
          },
        },
      });
      master.to({}, { duration: 1 });

      let free: [number, number] | null = null;

      const place = () => {
        const max = ScrollTrigger.maxScroll(window);
        if (max <= 0) return;
        const pin = ScrollTrigger.getById("projetos-pin");
        const careerTop = docTop("#carreira");
        const contactTop = docTop("#contato");
        const careerEnd =
          careerTop != null && contactTop != null ? Math.max(careerTop, contactTop - window.innerHeight * (1 - CONTATO_VISIVEL_ANTES_DA_TRAVA)) : null;
        free = careerTop != null && careerEnd != null ? [careerTop, careerEnd] : null;
        const points: [string, number | null | undefined][] = [
          ["hero", 0],
          ["projetos", pin?.start],
          ["projetos-fim", pin?.end],
          ["carreira", careerTop],
          ["carreira-fim", careerEnd],
          ["contato", contactTop],
          ["fim", max],
        ];
        points.forEach(([name, y]) => {
          if (y == null) return;
          master.addLabel(name, Math.min(1, Math.max(0, y / max)));
        });
      };
      place();
      ScrollTrigger.addEventListener("refresh", place);
      refreshScrollTriggers();

      return () => ScrollTrigger.removeEventListener("refresh", place);
    },
    { dependencies: [] },
  );

  return null;
}
