import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ListaDeExperiencias } from "@/app/carreira/_componentes/lista-de-experiencias";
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
        </div>

        <ListaDeExperiencias variante="resumo" />

        <div className="flex justify-start border-t border-line pt-8">
          <Link
            href="/carreira"
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-fg px-8 text-base font-semibold text-on-fg transition-opacity hover:opacity-85"
          >
            {careerPage.seeFull}
            <ArrowRight
              size={22}
              strokeWidth={2.25}
              aria-hidden
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
