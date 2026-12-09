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

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
        <p className="max-w-[40rem] text-[clamp(18px,1.6vw,22px)] leading-[1.55]">{profile.bio}</p>

        <div className="min-w-0">
          <dl className="grid grid-cols-[96px_minmax(0,1fr)] gap-y-3 border-t border-line pt-6 text-[15px] leading-6">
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
