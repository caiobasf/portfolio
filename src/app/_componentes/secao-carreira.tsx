"use client";

import { useState } from "react";
import { ListaDeExperiencias } from "@/app/_componentes/lista-de-experiencias";
import { LinkCurriculo } from "@/app/_componentes/link-curriculo";
import { BotaoSublinhadoAcao } from "@/componentes/botao-sublinhado";
import { careerPage } from "@/content/site";
import { refreshScrollTriggers } from "@/lib/gsap";

export function SecaoCarreira() {
  const [completa, setCompleta] = useState(false);

  return (
    <section id="carreira" aria-labelledby="carreira-titulo" className="relative">
      <div className="mx-auto w-full max-w-[1320px] px-5 pt-[104px] pb-28 lg:px-12">
        <div data-lock className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="carreira-titulo"
            className="font-display text-[clamp(30px,3.4vw,38px)] leading-[1.05] font-bold tracking-[-0.025em] [font-stretch:118%]"
          >
            {careerPage.title}
          </h2>
          <LinkCurriculo>{careerPage.resume}</LinkCurriculo>
        </div>

        <ListaDeExperiencias variante={completa ? "completa" : "resumo"} />

        <div aria-hidden="true" className="border-t border-line" />
        <div data-botao-carreira className="mt-8 w-fit">
          <BotaoSublinhadoAcao
            aria-expanded={completa}
            onClick={() => {
              setCompleta((valor) => !valor);
              refreshScrollTriggers();
            }}
          >
            {completa ? careerPage.seeLess : careerPage.seeFull}
          </BotaoSublinhadoAcao>
        </div>
      </div>
    </section>
  );
}
