import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ListaDeExperiencias } from "@/app/carreira/_componentes/lista-de-experiencias";
import { LinkCurriculo } from "@/app/_componentes/link-curriculo";
import { careerPage } from "@/content/site";

export function SecaoCarreira() {
  return (
    <section id="carreira" aria-labelledby="carreira-titulo" className="relative">
      <div className="mx-auto w-full max-w-[1064px] px-5 pt-[104px] pb-16">
        <div data-lock className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-xs">{careerPage.eyebrow}</p>
            <h2
              id="carreira-titulo"
              className="mt-2.5 font-display text-[clamp(30px,3.4vw,38px)] leading-[1.05] font-bold tracking-[-0.025em] [font-stretch:118%]"
            >
              {careerPage.title}
            </h2>
          </div>
          <LinkCurriculo>{careerPage.resume}</LinkCurriculo>
        </div>

        <ListaDeExperiencias variante="resumo" />

        <div className="mt-8 flex justify-center border-t border-line pt-8">
          <Link
            href="/carreira"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-on-fg transition-opacity hover:opacity-85"
          >
            {careerPage.seeFull}
            <ArrowRight size={16} strokeWidth={2} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
