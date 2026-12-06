import { hero } from "@/content/site";

export function Apresentacao() {
  return (
    <section
      aria-label="Apresentação"
      className="mx-auto flex min-h-dvh w-full max-w-[1064px] flex-col px-5 pt-32 pb-[132px] sm:pt-[190px] sm:pb-[72px]"
    >
      <p className="text-[clamp(18px,1.8vw,24px)] tracking-[-0.01em] text-fg-muted">{hero.greeting}</p>

      <h1 className="mt-3.5 font-display text-[clamp(88px,15vw,220px)] leading-[0.9] font-extrabold tracking-[-0.04em] [font-stretch:125%]">
        {hero.name}
      </h1>

      <p className="mt-7 max-w-[44rem] font-display text-[clamp(20px,2.3vw,30px)] leading-[1.3] font-light tracking-[-0.02em] [font-stretch:112%] sm:mt-10">
        {hero.lead} <strong className="font-bold">{hero.leadStrong}</strong>
      </p>

      <a
        href="#projetos"
        className="mt-auto inline-flex items-center gap-3.5 self-start rounded pt-12 text-[15px] font-medium transition-opacity duration-150 hover:opacity-65 focus-visible:outline-offset-[6px] sm:gap-[18px] sm:text-base"
      >
        <svg
          viewBox="0 0 22 64"
          aria-hidden
          className="hero-arrow h-14 w-5 fill-none stroke-current stroke-2 sm:h-16 sm:w-[22px]"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 2v58" />
          <path d="m3 52 8 8 8-8" />
        </svg>
        {hero.more}
      </a>
    </section>
  );
}
