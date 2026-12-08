import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { TelasDoProjeto } from "@/app/projetos/_componentes/telas-do-projeto";
import { BotaoSublinhado } from "@/componentes/botao-sublinhado";
import { CabecalhoDePagina, ContainerDePagina } from "@/componentes/cabecalho-de-pagina";
import { projects } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project ? `${project.name} — Projeto` : "Projeto não encontrado" };
}

export default async function PaginaProjeto({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <ContainerDePagina>
      <Link
        href="/#projetos"
        className="mb-10 inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-fg-muted transition-colors hover:text-fg"
      >
        <ArrowLeft size={14} aria-hidden />
        Voltar aos projetos
      </Link>

      <CabecalhoDePagina
        eyebrow="projeto"
        title={project.name}
        action={
          project.href ? (
            <BotaoSublinhado href={project.href} target="_blank" rel="noreferrer">
              Visitar projeto
            </BotaoSublinhado>
          ) : undefined
        }
      />

      <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tracking-[0.08em] text-fg-muted">
        <span>{project.period}</span>
        {project.status && <span>{project.status}</span>}
      </p>

      {project.images.length > 0 && (
        <div className="mt-12">
          <TelasDoProjeto imagens={project.images} nome={project.name} />
        </div>
      )}

      <section aria-labelledby="projeto-feito" className="mt-14 max-w-[46rem]">
        <h2
          id="projeto-feito"
          className="font-display text-2xl leading-8 font-bold [font-stretch:112%]"
        >
          O que eu fiz
        </h2>
        <ul className="mt-5 flex list-disc flex-col gap-4 pl-5 text-[17px] leading-7 marker:text-fg-muted">
          {project.highlights.map((texto, i) => (
            <li key={i}>{texto}</li>
          ))}
        </ul>
      </section>
    </ContainerDePagina>
  );
}
