import { about, profile } from "@/content/site";

export function SecaoSobre() {
  const fatos = [
    { rotulo: about.facts.name, valor: profile.fullName },
    { rotulo: about.facts.role, valor: profile.role },
    { rotulo: about.facts.location, valor: profile.location },
    { rotulo: about.facts.now, valor: profile.now },
  ];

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
          <span className="block font-light">{about.titleLight}</span>
          <span className="block font-extrabold">{about.titleStrong}</span>
        </h2>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-start lg:gap-20">
        <figure
          data-lock
          className="relative aspect-[3/4] w-[min(80vw,360px)] overflow-hidden rounded-3xl border border-line bg-chip lg:w-full"
        >
          <img
            src="/fotos/caio-sobre.webp"
            alt="Caio Ferreira de óculos, boné vermelho e moletom cinza, de braços cruzados, em uma loja de roupas"
            width={1200}
            height={1600}
            loading="lazy"
            draggable={false}
            className="size-full object-cover"
          />
        </figure>

        <div className="min-w-0">
          <p className="max-w-[40rem] text-[clamp(18px,1.6vw,22px)] leading-[1.55]">{profile.bio}</p>

          <dl className="mt-12 grid max-w-[40rem] grid-cols-[96px_minmax(0,1fr)] gap-y-3 border-t border-line pt-6 text-[15px] leading-6">
            {fatos.map((fato) => (
              <div key={fato.rotulo} className="col-span-2 grid grid-cols-subgrid">
                <dt className="text-fg-muted">{fato.rotulo}</dt>
                <dd className="min-w-0 font-medium">{fato.valor}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <p className="eyebrow text-[11px]">{about.topics}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.topics.map((tema) => (
                <li key={tema} className="rounded-full bg-chip px-3 py-1.5 text-[13px] font-medium">
                  {tema}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
