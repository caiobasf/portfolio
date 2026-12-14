import { RoadmapJava } from "@/app/_componentes/roadmap-java";
import { studies, type Curso } from "@/content/site";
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

function LogoDoCurso({ src }: { src: string }) {
  const mascara = `url(${src})`;

  return (
    <span
      aria-hidden
      className="block h-12 w-10 shrink-0 bg-fg md:h-[60px] md:w-[52px]"
      style={{
        maskImage: mascara,
        maskMode: "luminance",
        maskRepeat: "no-repeat",
        maskPosition: "center",
        maskSize: "contain",
        WebkitMaskImage: mascara,
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        WebkitMaskSize: "contain",
      }}
    />
  );
}

function CartaoDoCurso({ curso }: { curso: Curso }) {
  return (
    <article className="flex w-full flex-col rounded-3xl border border-line bg-bg-elevated p-6 md:p-9">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs tracking-[0.04em] text-fg-muted">{curso.institution}</p>
        <span className="rounded-full bg-fg px-3 py-1 font-mono text-xs font-medium text-on-fg">
          {curso.status}
        </span>
      </div>

      <div className="mt-6 flex items-center gap-4 md:gap-5">
        <LogoDoCurso src={curso.logo} />
        <h3 className="font-display text-[clamp(32px,4vw,52px)] leading-none font-extrabold tracking-[-0.03em] [font-stretch:118%]">
          {curso.name}
        </h3>
      </div>
      <p className="mt-3 text-base leading-[25px] text-fg-muted md:text-[17px]">{curso.course}</p>

      {curso.progress ? (
        <div className="mt-10">
          <ProgressoDoCurso
            total={curso.progress.total}
            concluidos={curso.progress.concluidos}
            legenda={`${curso.progress.atual} · ${curso.progress.concluidos} de ${curso.progress.total} concluídos`}
          />
        </div>
      ) : null}

      <div className="mt-auto pt-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-5">
          <p className="min-w-0 text-sm leading-6 text-fg-muted">{curso.certificate}</p>
          <a
            href={curso.href}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs tracking-[0.04em] underline underline-offset-4 hover:text-fg-muted"
          >
            {curso.href.replace(/^https?:\/\//, "")}
          </a>
        </div>
      </div>
    </article>
  );
}

export function SecaoEstudos() {
  return (
    <section id="estudos" aria-labelledby="estudos-titulo" className="relative scroll-mt-24">
      <div className="mx-auto w-full max-w-[1320px] px-5 pt-6 lg:px-12">
        <div data-lock>
          <h2
            id="estudos-titulo"
            className="font-display text-[clamp(30px,3.4vw,38px)] leading-[1.05] font-bold tracking-[-0.025em] [font-stretch:118%]"
          >
            {studies.title}
          </h2>
        </div>

        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {studies.courses.map((curso) => (
            <li key={curso.name} className="flex">
              <CartaoDoCurso curso={curso} />
            </li>
          ))}
        </ul>

        <RoadmapJava roadmap={studies.roadmap} rotulos={studies.roadmapUi} />
      </div>
    </section>
  );
}
