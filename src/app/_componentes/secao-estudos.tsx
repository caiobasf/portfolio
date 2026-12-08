import { studies } from "@/content/site";
import { cn } from "@/lib/cn";

function ProgressoDoCurso({
  total,
  concluidos,
  legenda,
}: {
  total: number;
  concluidos: number;
  legenda: string;
}) {
  return (
    <div>
      <div
        role="progressbar"
        aria-label={legenda}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={concluidos}
        className="flex gap-1.5"
      >
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            aria-hidden
            className={cn(
              "h-2 flex-1 rounded-full",
              i < concluidos ? "bg-fg" : i === concluidos ? "bg-fg-muted" : "bg-line",
            )}
          />
        ))}
      </div>
      <p className="mt-3 font-mono text-xs tracking-[0.04em] text-fg-muted">{legenda}</p>
    </div>
  );
}

export function SecaoEstudos() {
  const { main, roadmaps } = studies;

  return (
    <section id="estudos" aria-labelledby="estudos-titulo" className="relative">
      <div className="mx-auto w-full max-w-[1064px] px-5 pt-6">
        <div data-lock>
          <h2
            id="estudos-titulo"
            className="font-display text-[clamp(30px,3.4vw,38px)] leading-[1.05] font-bold tracking-[-0.025em] [font-stretch:118%]"
          >
            {studies.title}
          </h2>
          <p className="mt-3 max-w-[520px] text-base leading-[25px] text-fg-muted">{studies.description}</p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <article className="flex flex-col rounded-3xl border border-line bg-bg-elevated p-6 md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs tracking-[0.04em] text-fg-muted">{main.institution}</p>
              <span className="rounded-full bg-fg px-3 py-1 font-mono text-xs font-medium text-on-fg">
                {main.status}
              </span>
            </div>

            <h3 className="mt-6 font-display text-[clamp(40px,5vw,60px)] leading-none font-extrabold tracking-[-0.03em] [font-stretch:118%]">
              {main.name}
            </h3>
            <p className="mt-3 text-base leading-[25px] text-fg-muted md:text-[17px]">{main.course}</p>

            <div className="mt-10">
              <ProgressoDoCurso
                total={main.totalModules}
                concluidos={main.completedModules}
                legenda={`${main.currentModule} · ${main.completedModules} de ${main.totalModules} concluídos`}
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-5">
              <p className="min-w-0 text-sm leading-6 text-fg-muted">{main.certificate}</p>
              <a
                href={main.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs tracking-[0.04em] underline underline-offset-4 hover:text-fg-muted"
              >
                {main.href.replace(/^https?:\/\//, "")}
              </a>
            </div>
          </article>

          <div className="flex flex-col">
            <h3 className="font-display text-[22px] leading-none font-semibold tracking-[-0.02em] [font-stretch:112%]">
              {studies.roadmapsTitle}
            </h3>
            <ul className="mt-5 flex flex-1 flex-col gap-4">
              {roadmaps.map((r, i) => (
                <li key={i} className="flex-1 rounded-3xl border border-line bg-bg-elevated p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-display text-lg leading-tight font-semibold tracking-[-0.015em] [font-stretch:108%]">
                      {r.name}
                    </p>
                    <span className="rounded-full bg-chip px-3 py-1 font-mono text-xs text-fg-muted">
                      {r.status}
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] leading-6 text-fg-muted">{r.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
