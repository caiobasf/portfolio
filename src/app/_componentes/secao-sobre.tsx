import { about, profile } from "@/content/site";

export function SecaoSobre() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="mx-auto w-full max-w-[1320px] scroll-mt-24 px-5 pt-6 pb-28 lg:px-12"
    >
      <div data-lock>
        <h2
          id="sobre-titulo"
          className="font-display text-[clamp(32px,4.4vw,58px)] leading-[1.04] tracking-[-0.03em] [font-stretch:112%]"
        >
          <span className="font-light">{about.titleLight}</span> <span className="font-extrabold">{about.titleStrong}</span>
        </h2>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <figure
          data-lock
          className="relative aspect-[3/4] w-[min(80vw,360px)] overflow-hidden rounded-3xl border border-line bg-chip lg:w-full"
        >
          <img
            src="/fotos/caio-sobre.webp"
            alt="Caio Bruno Ferreira (caiobasf) de óculos, camiseta preta e colete azul de Intervention Marshal, com o polegar para cima, diante de um painel da Fórmula 1 em São Paulo"
            width={1200}
            height={1600}
            loading="lazy"
            draggable={false}
            className="size-full object-cover"
          />
        </figure>

        <div className="min-w-0 space-y-8">
          {profile.bio.map((paragrafo, i) => (
            <p key={i} className="max-w-[40rem] text-[clamp(20px,2vw,28px)] leading-[1.5] tracking-[-0.01em] text-fg-muted">
              {paragrafo.map((trecho, j) =>
                trecho.href ? (
                  <a
                    key={j}
                    href={trecho.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-block text-fg"
                  >
                    {trecho.texto}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                  </a>
                ) : (
                  <span key={j} className={trecho.destaque ? "text-fg" : undefined}>
                    {trecho.texto}
                  </span>
                ),
              )}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
