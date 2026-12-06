"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { contact, socials, type SocialKey } from "@/content/site";
import { IconeGitHub, IconeGmail, IconeInstagram, IconeLinkedIn } from "@/componentes/icones";
import { FormularioContato } from "@/app/_componentes/formulario-contato";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const icons: Record<SocialKey, React.ComponentType<{ className?: string }>> = {
  github: IconeGitHub,
  linkedin: IconeLinkedIn,
  gmail: IconeGmail,
  instagram: IconeInstagram,
};

const hrefOf = (key: SocialKey) => socials.find((s) => s.key === key)!.href;
const labelOf = (key: SocialKey) => socials.find((s) => s.key === key)!.label;

function docPos(el: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x, y };
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
    }
    ta.remove();
    return ok;
  }
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        if (await copyText(text)) {
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }
      }}
      aria-label={copied ? "E-mail copiado" : "Copiar e-mail"}
      className="relative z-10 h-[34px] shrink-0 cursor-pointer rounded-full border border-line px-3.5 text-[13px] font-medium transition-colors hover:bg-chip"
    >
      <span aria-live="polite">{copied ? contact.copied : contact.copy}</span>
    </button>
  );
}

export function SecaoContato() {
  const root = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduce) return;
      const section = root.current;
      const dock = document.querySelector<HTMLElement>("[data-dock]");
      if (!section || !dock) return;
      const els = gsap.utils.toArray<HTMLElement>("[data-contact-icon]", section);

      const fromDock = (el: HTMLElement) => {
        const item = dock.querySelector<HTMLElement>(`[data-dock-item="${el.dataset.contactIcon}"] a > span`);
        if (!item) return { x: 0, y: 0, scale: 1 };
        const d = item.getBoundingClientRect();
        const pos = docPos(el);
        const startScroll = docPos(section).y - window.innerHeight * 0.78;
        const cx = pos.x + el.offsetWidth / 2;
        const cy = pos.y + el.offsetHeight / 2;
        return {
          x: d.left + d.width / 2 - cx,
          y: d.top + d.height / 2 - (cy - startScroll),
          scale: d.width / el.offsetWidth,
        };
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          id: "dock-flight",
          trigger: section,
          start: "top 78%",
          end: "top 30%",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => dock.toggleAttribute("inert", self.progress > 0.04),
          onLeaveBack: () => dock.removeAttribute("inert"),
        },
      });

      tl.to(dock, { opacity: 0, y: 80, scale: 0.9, duration: 0.6 }, 0);
      els.forEach((el, i) => {
        tl.fromTo(
          el,
          { x: () => fromDock(el).x, y: () => fromDock(el).y, scale: () => fromDock(el).scale },
          { x: 0, y: 0, scale: 1, duration: 0.8 },
          i * 0.04,
        );
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.12 }, i * 0.04);
      });

      return () => {
        dock.removeAttribute("inert");
        gsap.set(dock, { clearProps: "opacity,transform" });
      };
    },
    { scope: root, dependencies: [reduce], revertOnUpdate: true },
  );

  return (
    <section
      id="contato"
      ref={root}
      aria-labelledby="contato-titulo"
      className="mx-auto w-full max-w-[1064px] px-5 pt-[140px] pb-[120px]"
    >
      <div data-lock>
        <p className="eyebrow text-xs">{contact.eyebrow}</p>
        <h2
          id="contato-titulo"
          className="mt-4 font-display text-[clamp(32px,4.4vw,58px)] leading-[1.04] tracking-[-0.03em] [font-stretch:112%]"
        >
          <span className="block font-light">{contact.titleLight}</span>
          <span className="block font-extrabold">{contact.titleStrong}</span>
        </h2>
      </div>

      <div className="mt-14 flex flex-wrap items-start gap-6">
        <div className="min-w-0 flex-[1_1_380px]">
          <ul className="border-t border-line">
            {contact.channels.map((c) => {
              const Icon = icons[c.key];
              const href = hrefOf(c.key);
              const external = !href.startsWith("mailto:");
              return (
                <li
                  key={c.key}
                  className="group relative flex items-center gap-4 rounded-[4px] border-b border-line px-3 py-3.5 transition-colors hover:bg-chip"
                >
                  <span
                    data-contact-icon={c.key}
                    aria-hidden
                    className="relative z-[45] grid size-12 shrink-0 place-items-center rounded-full bg-fg text-on-fg will-change-transform"
                  >
                    <Icon className="size-[42%]" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                    <span className="font-mono text-[11px] text-fg-muted">{c.label}</span>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      aria-label={`${c.action}: ${labelOf(c.key)} ${c.value}`}
                      className="truncate text-[19px] font-medium tracking-[-0.01em] after:absolute after:inset-0 after:rounded-[4px] after:content-['']"
                    >
                      {c.value}
                    </a>
                  </span>
                  <span aria-hidden className="flex shrink-0 items-center gap-1.5">
                    <span className="hidden text-[13px] font-medium text-fg-muted sm:inline">{c.action}</span>
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-200 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                  {c.key === "gmail" && <CopyButton text={c.value} />}
                </li>
              );
            })}
          </ul>
        </div>

        <div data-lock="section" className="relative min-w-0 flex-[1_1_380px]">
          <FormularioContato />
        </div>
      </div>
    </section>
  );
}
