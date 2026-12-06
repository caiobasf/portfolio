import type { CSSProperties } from "react";
import { careerPage, type CareerItem, type CareerSection } from "@/content/site";

const stripes: CSSProperties = {
  backgroundImage: "repeating-linear-gradient(135deg, var(--chip) 0 10px, transparent 10px 20px)",
};

function Photo({ src, label }: { src: string | null; label: string }) {
  if (src) {
    return <img src={src} alt={label} className="size-full rounded-2xl border border-line object-cover" />;
  }
  return (
    <div
      role="img"
      aria-label={label}
      style={stripes}
      className="flex size-full items-end rounded-2xl border border-line bg-bg-elevated p-3 font-mono text-[11px] text-fg-muted"
    >
      [foto de destaque]
    </div>
  );
}

export type ExperienceVariant = "summary" | "full";

export function Experience({
  item,
  photoHeight,
  variant,
}: {
  item: CareerItem;
  photoHeight: number;
  variant: ExperienceVariant;
}) {
  const sections: CareerSection[] = variant === "full" ? item.sections : [{ items: item.summary }];

  return (
    <article className="grid grid-cols-1 gap-5 border-t border-line py-8 md:grid-cols-[var(--timeline-left)_minmax(0,1fr)] md:items-start md:gap-x-[var(--timeline-gap)]">
      <div className="md:self-stretch">
        <div className="flex flex-col items-start gap-3 md:sticky md:top-28">
          {item.logo ? (
            <div data-timeline-logo className="h-16 w-full max-w-[168px] md:h-[88px]">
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
              className="grid size-16 shrink-0 place-items-center rounded-[18px] border border-line bg-bg-elevated font-mono text-[11px] text-fg-muted md:size-[88px] md:rounded-[22px]"
            >
              [logo]
            </div>
          )}
          <div className="flex min-w-0 flex-col items-start gap-2">
            <h3 className="font-display text-[22px] leading-6 font-semibold [font-stretch:112%]">{item.company}</h3>
            <span className="rounded-full bg-fg px-3 py-1 font-mono text-xs font-medium text-on-fg">
              {item.period}
            </span>
            <span className="text-sm leading-5 text-fg-muted">{item.role}</span>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <div
          className="grid grid-cols-[1.5fr_1fr] gap-3"
          style={{ height: `clamp(120px, 38vw, ${photoHeight}px)` }}
        >
          <Photo src={item.photos[0]} label={`Foto de destaque 1 de ${item.company}`} />
          <Photo src={item.photos[1]} label={`Foto de destaque 2 de ${item.company}`} />
        </div>

        <div className="flex max-w-[46rem] flex-col gap-4">
          <span className="eyebrow text-[11px] tracking-[0.18em]">{careerPage.about}</span>
          {sections.map((section, i) => (
            <div key={i} className="flex flex-col gap-2.5">
              {section.title && (
                <h4 className="font-display text-base leading-6 font-semibold [font-stretch:108%]">
                  {section.title}
                </h4>
              )}
              <ul className="flex list-disc flex-col gap-2 pl-[18px] text-[15px] leading-6 marker:text-fg-muted">
                {section.items.map((text, j) => (
                  <li key={j}>{text}</li>
                ))}
              </ul>
            </div>
          ))}

          {item.stack.length > 0 && (
            <ul aria-label="Tecnologias" className="mt-1 flex flex-wrap gap-1.5">
              {item.stack.map((s, i) => (
                <li key={i} className="rounded-full bg-chip px-2.5 py-1 font-mono text-[11px]">
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
