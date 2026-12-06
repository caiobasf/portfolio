import { type CareerItem, type CareerSection } from "@/content/site";

function Photo({ src, label, position }: { src: string; label: string; position: string }) {
  return (
    <div className="relative min-h-0 overflow-hidden rounded-2xl border border-line">
      <img
        src={src}
        alt={label}
        className="absolute inset-0 size-full object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

export type VarianteExperiencia = "resumo" | "completa";

export function Experiencia({ item, variante }: { item: CareerItem; variante: VarianteExperiencia }) {
  const sections: CareerSection[] = variante === "completa" ? item.sections : [{ items: item.summary }];

  return (
    <article className="grid grid-cols-1 gap-5 border-t border-line py-8 md:grid-cols-[var(--timeline-left)_minmax(0,1fr)] md:items-start md:gap-x-[var(--timeline-gap)]">
      <div className="md:self-stretch">
        <div className="flex flex-col items-start gap-3 md:sticky md:top-28">
          {item.logo ? (
            <div data-timeline-logo className="size-20 shrink-0">
              <img
                src={item.logo}
                alt={`Logo de ${item.company}`}
                className="size-full object-contain object-left"
              />
            </div>
          ) : (
            <div
              role="img"
              aria-label={`Logo de ${item.company}`}
              data-timeline-logo
              className="grid size-20 shrink-0 place-items-center rounded-[18px] border border-line bg-bg-elevated font-mono text-[11px] text-fg-muted"
            >
              [logo]
            </div>
          )}
          <div className="flex min-w-0 flex-col items-start gap-2">
            <h3 className="font-display text-[22px] leading-6 font-semibold [font-stretch:112%]">{item.company}</h3>
            <p className="rounded-full bg-fg px-3 py-1 font-mono text-xs leading-5 font-semibold tracking-[0.14em] text-on-fg">
              {item.period}
            </p>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        {item.photos && (
          <div className="grid h-[clamp(110px,26vw,190px)] max-w-[46rem] grid-cols-[1.5fr_1fr] grid-rows-[minmax(0,1fr)] gap-3">
            <Photo src={item.photos[0]} position="50% 22%" label={`Foto de destaque 1 de ${item.company}`} />
            <Photo src={item.photos[1]} position="50% 50%" label={`Foto de destaque 2 de ${item.company}`} />
          </div>
        )}

        <div className="flex max-w-[46rem] flex-col gap-7">
          <header className="flex flex-col gap-1.5">
            <h4 className="font-display text-2xl leading-8 font-bold text-balance [font-stretch:112%]">{item.role}</h4>
            <p className="w-fit rounded-full bg-fg px-3.5 py-1 font-mono text-sm leading-6 font-semibold tracking-[0.14em] text-on-fg">
              {item.period}
            </p>
          </header>
          {sections.map((section, i) => (
            <div key={i} className="flex flex-col gap-4">
              {section.title && (
                <h5 className="font-display text-lg leading-6 font-semibold [font-stretch:108%]">
                  {section.title}
                </h5>
              )}
              <ul className="flex list-disc flex-col gap-4 pl-5 text-[17px] leading-7 marker:text-fg-muted">
                {section.items.map((text, j) => (
                  <li key={j}>{text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
