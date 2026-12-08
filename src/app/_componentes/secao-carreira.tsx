import Link from "next/link";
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
        <div data-botao-carreira className="mt-8 w-fit">
          <Link
            href="/carreira"
            className="group inline-flex h-14 items-center rounded-full bg-fg px-8 text-base font-semibold whitespace-nowrap text-on-fg"
          >
            <span className="relative inline-block leading-5 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100">
              {careerPage.seeFull}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
