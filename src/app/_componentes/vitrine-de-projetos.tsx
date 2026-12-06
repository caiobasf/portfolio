"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { frame, mod, wrapOffset, type Mode } from "@/lib/carousel";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { projects, type Project } from "@/content/site";
import { FaixaDeTecnologias } from "@/app/_componentes/faixa-de-tecnologias";
import { cn } from "@/lib/cn";

const N = projects.length;
const DURATION = 1.05;

const ANGLES = [135, 45, 90, 0];

type Parts = {
  card: HTMLElement;
  veil: HTMLElement;
  image: HTMLElement;
  details: HTMLElement;
  text: HTMLElement;
  content: HTMLElement;
  overlay: HTMLElement;
  active: boolean;
};

function Arrow({ dir, onClick, label }: { dir: "prev" | "next"; onClick: () => void; label: string }) {
  const next = dir === "next";
  const line = (
    <span
      aria-hidden
      className={cn(
        "block h-0.5 w-4 rounded-full bg-current transition-[width] duration-[250ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:w-6 md:w-[22px] md:group-hover:w-[34px]",
        next ? "-mr-[11px]" : "-ml-[11px]",
      )}
    />
  );
  const chevron = (
    <svg
      viewBox="0 0 14 22"
      aria-hidden
      className="h-4 w-2.5 shrink-0 fill-none stroke-current stroke-2 md:h-[22px] md:w-3.5"
    >
      <path d={next ? "m3 3 8 8-8 8" : "M11 3 3 11l8 8"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "group pointer-events-auto flex size-12 cursor-pointer items-center justify-center rounded-full shadow-soft transition-transform duration-[250ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.08] active:scale-[0.94] md:size-[72px]",
        next ? "bg-fg text-on-fg" : "border border-line bg-bg-elevated text-fg",
      )}
    >
      {next ? (
        <>
          {line}
          {chevron}
        </>
      ) : (
        <>
          {chevron}
          {line}
        </>
      )}
    </button>
  );
}

function ProjectCard({
  project,
  index,
  mode,
  onSelect,
}: {
  project: Project;
  index: number;
  mode: Mode;
  onSelect: (i: number) => void;
}) {
  const f = frame(wrapOffset(index, N), mode);
  const mono = "font-mono text-fg-muted";
  const link = project.href.startsWith("[") ? undefined : project.href;
  const angle = ANGLES[index % ANGLES.length];

  return (
    <article
      data-card
      aria-roledescription="slide"
      aria-label={`Projeto ${index + 1} de ${N}`}
      aria-hidden={!f.active}
      style={f.card}
      className="relative [grid-area:1/1] h-full w-[84vw] overflow-hidden rounded-3xl border border-line bg-bg-elevated shadow-[0_40px_80px_-30px_rgb(0_0_0/var(--proj-shadow))] will-change-transform lg:w-[min(940px,66vw)]"
    >
      <div
        data-content
        inert={!f.active}
        className="grid h-full grid-rows-[40%_1fr] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:grid-rows-1"
      >
        <div className="relative overflow-hidden border-b border-line lg:border-r lg:border-b-0">
          <div data-image style={f.image} className="absolute inset-0 will-change-transform">
            {project.cover ? (
              <img src={project.cover} alt="" className="size-full object-cover" />
            ) : (
              <div
                style={{
                  backgroundImage: `repeating-linear-gradient(${angle}deg, var(--line) 0 1px, transparent 1px 16px)`,
                }}
                className={cn(
                  mono,
                  "size-full bg-chip pt-8 pl-[calc(8%+20px)] text-[11px] tracking-[0.15em] lg:pt-[76px] lg:pl-[calc(8%+28px)]",
                )}
              >
                [IMAGEM PRINCIPAL]
              </div>
            )}
          </div>
          <div
            data-details
            style={f.details}
            className="absolute right-7 bottom-7 hidden w-[42%] flex-col gap-3 will-change-transform lg:flex"
          >
            {project.details.map((d, k) => (
              <div
                key={k}
                className={cn(
                  mono,
                  "grid aspect-[16/10] place-items-center overflow-hidden rounded-xl border border-line bg-bg-elevated text-[10px] tracking-[0.12em] shadow-soft",
                )}
              >
                {d ? (
                  <img src={d} alt="" className="size-full object-cover" />
                ) : (
                  `[DETALHE ${k + 1}]`
                )}
              </div>
            ))}
          </div>
        </div>

        <div data-text style={f.text} className="flex min-h-0 will-change-[transform,opacity] min-w-0 flex-col justify-between p-5 md:p-9">
          <div>
            <p className={cn(mono, "text-xs")}>
              {String(index + 1).padStart(2, "0")} · {project.year} · {project.type}
            </p>
            <h3 className="mt-3.5 font-display text-[26px] leading-[1.08] font-bold tracking-[-0.025em] [font-stretch:108%] md:text-[32px]">
              {project.name}
            </h3>
            <p className="mt-3.5 text-[15px] leading-6 text-fg-muted md:text-base md:leading-[25px]">
              {project.summary}
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <FaixaDeTecnologias stack={project.stack} />
            <a
              href={link}
              target={link ? "_blank" : undefined}
              rel={link ? "noreferrer" : undefined}
              aria-disabled={link ? undefined : true}
              className="inline-flex h-11 items-center self-start rounded-full bg-fg px-[18px] text-[15px] font-semibold text-on-fg"
            >
              Ver projeto completo →
            </a>
          </div>
        </div>
      </div>

      <div data-veil style={f.veil} aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-bg will-change-[opacity]" />
      <button
        type="button"
        data-overlay
        tabIndex={-1}
        onClick={() => onSelect(index)}
        aria-label={`Ir para ${project.name}`}
        style={{ display: f.active ? "none" : "block" }}
        className="absolute inset-0 z-30 cursor-pointer"
      />
    </article>
  );
}

export function VitrineDeProjetos() {
  const reduce = usePrefersReducedMotion();
  const mode: Mode = reduce ? "fade" : "full";
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const parts = useRef<Parts[]>([]);
  const modeRef = useRef<Mode>(mode);
  const state = useRef({ pos: 0, target: 0 });
  const currentRef = useRef(0);
  const [current, setCurrent] = useState(0);

  const apply = () => {
    const { pos } = state.current;
    parts.current.forEach((p, i) => {
      const f = frame(wrapOffset(i - pos, N), modeRef.current);
      Object.assign(p.card.style, f.card);
      Object.assign(p.veil.style, f.veil);
      Object.assign(p.image.style, f.image);
      Object.assign(p.details.style, f.details);
      Object.assign(p.text.style, f.text);
      if (p.active !== f.active) {
        p.active = f.active;
        p.card.setAttribute("aria-hidden", String(!f.active));
        p.content.inert = !f.active;
      }
      p.overlay.style.display = f.active || modeRef.current === "fade" ? "none" : "block";
    });
    const next = mod(Math.round(pos), N);
    if (next !== currentRef.current) {
      currentRef.current = next;
      setCurrent(next);
    }
  };

  useEffect(() => {
    parts.current = Array.from(section.current?.querySelectorAll<HTMLElement>("[data-card]") ?? []).map((card, i) => ({
      card,
      veil: card.querySelector<HTMLElement>("[data-veil]")!,
      image: card.querySelector<HTMLElement>("[data-image]")!,
      details: card.querySelector<HTMLElement>("[data-details]")!,
      text: card.querySelector<HTMLElement>("[data-text]")!,
      content: card.querySelector<HTMLElement>("[data-content]")!,
      overlay: card.querySelector<HTMLElement>("[data-overlay]")!,
      active: i === 0,
    }));
    const pos = state.current;
    return () => {
      gsap.killTweensOf(pos);
    };
  }, []);

  useEffect(() => {
    modeRef.current = mode;
    apply();
  }, [mode]);

  useGSAP(
    () => {
      if (reduce) return;
      gsap.fromTo(
        stage.current,
        { scale: 0.88, y: 40, opacity: 0.35, transformOrigin: "50% 0%" },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top bottom", end: "top top", scrub: true },
        },
      );
      ScrollTrigger.create({
        id: "projetos-pin",
        trigger: section.current,
        start: "top top",
        end: "+=100%",
        pin: true,
        pinSpacing: true,
      });
    },
    { scope: section, dependencies: [reduce], revertOnUpdate: true },
  );

  const tweenTo = (target: number) => {
    state.current.target = target;
    gsap.to(state.current, {
      pos: target,
      duration: reduce ? 0.35 : DURATION,
      ease: reduce ? "power1.inOut" : "power3.inOut",
      overwrite: true,
      onUpdate: apply,
    });
  };

  const move = (delta: number) => {
    if (N > 1) tweenTo(state.current.target + delta);
  };
  const goTo = (i: number) => tweenTo(state.current.target + wrapOffset(i - state.current.target, N));

  return (
    <section
      id="projetos"
      ref={section}
      aria-roledescription="carrossel"
      aria-label="Projetos"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
      className="relative h-dvh min-h-[680px] overflow-hidden outline-offset-[-6px]"
    >
      <div ref={stage} className="h-full overflow-hidden will-change-transform">
        <header className="px-5 pt-[min(104px,11.5dvh)] text-center">
          <p className="eyebrow text-xs">projetos</p>
          <h2 className="mt-2.5 font-display text-[clamp(36px,4.4vw,52px)] leading-none tracking-[-0.03em] [font-stretch:125%]">
            <span className="font-light">O que eu</span> <span className="font-extrabold">construí</span>
          </h2>
        </header>

        <div className="relative mt-[min(62px,6dvh)] grid h-[min(540px,calc(100dvh-260px))] min-h-[400px] place-items-center">
          {projects.map((p, i) => (
            <ProjectCard key={i} project={p} index={i} mode={mode} onSelect={goTo} />
          ))}

          {N > 1 && (
            <div className="pointer-events-none absolute inset-x-3 top-[20%] z-[200] flex -translate-y-1/2 justify-between md:inset-x-8 lg:top-1/2">
              <Arrow dir="prev" label="Projeto anterior" onClick={() => move(-1)} />
              <Arrow dir="next" label="Próximo projeto" onClick={() => move(1)} />
            </div>
          )}
        </div>

        <p className="sr-only" aria-live="polite">
          Projeto {current + 1} de {N}: {projects[current].name}
        </p>
      </div>
    </section>
  );
}
