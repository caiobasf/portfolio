import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ListaDeExperiencias } from "@/app/carreira/_componentes/lista-de-experiencias";
import { careerPage } from "@/content/site";

export function SecaoCarreira() {
  return (
    <section id="carreira" aria-labelledby="carreira-titulo" className="relative">
      <div className="mx-auto w-full max-w-[1064px] px-5 pt-[104px] pb-28">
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

        <div aria-hidden="true" className="border-t border-line" />
        <div className="mt-8 w-fit transition-transform duration-[550ms] ease-[cubic-bezier(0.76,0,0.24,1)] lg:sticky lg:bottom-[26px] lg:z-30 lg:translate-y-[calc(var(--barra-cookies,0px)*-1)]">
          <Link
            href="/carreira"
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-fg px-8 text-base font-semibold whitespace-nowrap text-on-fg transition-opacity hover:opacity-85"
          >
            <span className="underline underline-offset-4">{careerPage.seeFull}</span>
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
