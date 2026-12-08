import { ListaDeExperiencias } from "@/app/carreira/_componentes/lista-de-experiencias";
import { BotaoSublinhado } from "@/componentes/botao-sublinhado";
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
          <BotaoSublinhado href="/carreira">{careerPage.seeFull}</BotaoSublinhado>
        </div>
      </div>
    </section>
  );
}
