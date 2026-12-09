import type { Metadata } from "next";
import { BotaoSublinhado } from "@/componentes/botao-sublinhado";
import { notFoundPage, profile } from "@/content/site";

export const metadata: Metadata = {
  title: `${notFoundPage.title} — ${profile.nickname}`,
};

export default function PaginaNaoEncontrada() {
  return (
    <section
      aria-labelledby="erro-titulo"
      className="mx-auto flex min-h-dvh w-full max-w-[1320px] flex-col justify-center px-5 pt-32 pb-28 lg:px-12"
    >
      <p className="eyebrow text-xs">{notFoundPage.eyebrow}</p>

      <p
        aria-hidden
        className="mt-4 font-display text-[clamp(120px,26vw,380px)] leading-[0.85] font-extrabold tracking-[-0.05em] select-none [font-stretch:125%]"
      >
        <span className="inline-block">4</span>
        <span className="zero-flutuando">0</span>
        <span className="inline-block">4</span>
      </p>

      <h1
        id="erro-titulo"
        className="mt-10 font-display text-[clamp(28px,3.4vw,44px)] leading-[1.08] tracking-[-0.03em] [font-stretch:112%]"
      >
        <span className="sr-only">{notFoundPage.title}. </span>
        <span className="block font-light">{notFoundPage.titleLight}</span>
        <span className="block font-extrabold">{notFoundPage.titleStrong}</span>
      </h1>

      <p className="mt-5 max-w-[34rem] text-base leading-[26px] text-fg-muted">{notFoundPage.description}</p>

      <div className="mt-10">
        <BotaoSublinhado href="/">{notFoundPage.back}</BotaoSublinhado>
      </div>
    </section>
  );
}
