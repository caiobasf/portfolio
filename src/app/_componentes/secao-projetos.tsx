import { GaleriaDoProjeto } from "@/app/_componentes/galeria-do-projeto";
import { projects, type Project } from "@/content/site";

function CartaoDeProjeto({ project, index }: { project: Project; index: number }) {
  const link = project.href ?? undefined;

  return (
    <article data-lock className="relative h-full rounded-3xl border border-line bg-bg-elevated p-2.5 md:p-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-chip">
        <GaleriaDoProjeto imagens={project.images} nome={project.name} ativa />
        <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-bg px-3.5 py-1.5 text-[13px] leading-4 font-medium">
          {project.category}
        </span>
      </div>

      <div className="px-2.5 pt-5 pb-3 md:px-3">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[clamp(22px,2vw,26px)] leading-[1.1] font-semibold tracking-[-0.02em] [font-stretch:108%]">
            {project.name}
          </h3>
          <span className="font-mono text-xs text-fg-muted">{String(index + 1).padStart(2, "0")}</span>
        </div>

        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="mt-1.5 inline-block font-mono text-xs tracking-[0.04em] break-all text-fg-muted underline underline-offset-4 hover:text-fg"
          >
            {link.replace(/^https?:\/\//, "")}
          </a>
        ) : (
          project.status && (
            <p className="mt-1.5 font-mono text-xs tracking-[0.04em] text-fg-muted">{project.status}</p>
          )
        )}

        <p className="mt-4 line-clamp-(--linhas) min-h-[calc(var(--linhas)*1.5rem)] text-[15px] leading-6 text-fg-muted">
          {project.summary}
        </p>
      </div>

      <span
        data-veu
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-3xl bg-scrim opacity-0 transition-opacity duration-300"
      />
    </article>
  );
}

export function SecaoProjetos() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="relative">
      <div className="mx-auto w-full max-w-[1320px] px-5 pt-[104px] pb-28 lg:px-12">
        <div data-lock>
          <h2
            id="projetos-titulo"
            className="font-display text-[clamp(28px,3vw,38px)] leading-none tracking-[-0.03em] [font-stretch:125%]"
          >
            <span className="font-light">O que venho</span> <span className="font-extrabold">construindo</span>
          </h2>
        </div>

        <ul className="mt-10 grid gap-5 [--linhas:9] min-[22.5rem]:[--linhas:7] min-[30rem]:[--linhas:5] sm:[--linhas:4] md:grid-cols-2 md:[--linhas:7] min-[55rem]:[--linhas:6] lg:gap-6 lg:[--linhas:5] xl:[--linhas:4] [&:has(li:is(:hover,:focus-within))>li:not(:hover,:focus-within)_[data-veu]]:opacity-100">
          {projects.map((project, i) => (
            <li key={project.name} className="min-w-0">
              <CartaoDeProjeto project={project} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
