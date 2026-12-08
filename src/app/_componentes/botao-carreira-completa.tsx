"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { CONTATO_VISIVEL_ANTES_DA_TRAVA } from "@/app/_componentes/trava-de-secoes";
import { careerPage } from "@/content/site";

const ATRACAO_COMECA_EM = 0.8;
const TOLERANCIA_PX = 6;

export function BotaoCarreiraCompleta() {
  const wrapper = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrapper.current;
      const section = el?.closest("section");
      if (!el || !section) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const setY = gsap.quickSetter(el, "y", "px");
        const forca = { valor: 0 };
        let y = 0;
        let preso = false;

        const render = () => {
          const doca = document.querySelector<HTMLElement>("[data-dock]");
          if (!doca) return;
          const caixa = el.getBoundingClientRect();
          const caixaDoca = doca.getBoundingClientRect();
          const centroNatural = caixa.top - y + caixa.height / 2;
          const alvo = (caixaDoca.top + caixaDoca.height / 2 - centroNatural) * forca.valor;
          if (Math.abs(alvo - y) < 0.1) return;
          y = alvo;
          setY(y);
        };

        const avaliar = () => {
          const altura = document.documentElement.clientHeight;
          const fundo = section.getBoundingClientRect().bottom;
          const repouso = altura * (1 - CONTATO_VISIVEL_ANTES_DA_TRAVA);
          const dentro = fundo <= altura * ATRACAO_COMECA_EM && fundo >= repouso - TOLERANCIA_PX;
          if (dentro === preso) return;
          preso = dentro;
          if (dentro) gsap.ticker.add(render);
          gsap.to(forca, {
            valor: dentro ? 1 : 0,
            duration: 0.6,
            ease: "power3.out",
            overwrite: true,
            onUpdate: render,
            onComplete: () => {
              if (!preso) gsap.ticker.remove(render);
            },
          });
        };

        const st = ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onUpdate: () => {
            avaliar();
            render();
          },
          onRefresh: () => {
            avaliar();
            render();
          },
        });

        return () => {
          st.kill();
          gsap.killTweensOf(forca);
          gsap.ticker.remove(render);
          gsap.set(el, { clearProps: "transform" });
        };
      });
      return () => mm.revert();
    },
    { scope: wrapper, dependencies: [] },
  );

  return (
    <div ref={wrapper} className="relative z-30 mt-8 w-fit">
      <Link
        href="/carreira"
        className="inline-flex h-14 items-center rounded-full bg-fg px-8 text-base font-semibold whitespace-nowrap text-on-fg transition-opacity hover:opacity-85"
      >
        <span className="underline underline-offset-4">{careerPage.seeFull}</span>
      </Link>
    </div>
  );
}
