"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { StackIcon } from "@/lib/stack-icons";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import type { StackItem } from "@/content/site";

type Tip = { name: string; x: number };

type GetIcon = (slug: string) => StackIcon | undefined;

function useStackIcons() {
  const [getIcon, setGetIcon] = useState<GetIcon>(() => () => undefined);
  useEffect(() => {
    let alive = true;
    import("@/lib/stack-icons").then((m) => alive && setGetIcon(() => m.getStackIcon));
    return () => {
      alive = false;
    };
  }, []);
  return getIcon;
}

function Tile({
  item,
  interactive,
  onTip,
  getIcon,
}: {
  item: StackItem;
  interactive: boolean;
  onTip: (name: string | null, el?: HTMLElement) => void;
  getIcon: GetIcon;
}) {
  const icon = getIcon(item.slug);
  return (
    <li aria-hidden={interactive ? undefined : true} className="shrink-0">
      <span
        role={interactive ? "img" : undefined}
        aria-label={interactive ? item.name : undefined}
        tabIndex={interactive ? 0 : -1}
        onPointerEnter={(e) => onTip(item.name, e.currentTarget)}
        onPointerLeave={() => onTip(null)}
        onFocus={(e) => onTip(item.name, e.currentTarget)}
        onBlur={() => onTip(null)}
        className="grid size-11 cursor-default place-items-center rounded-xl border border-line bg-chip text-fg transition-transform duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 focus-visible:-translate-y-1"
      >
        {icon ? (
          <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
            <path d={icon.path} />
          </svg>
        ) : (
          <span aria-hidden className="font-mono text-xs">
            {item.name.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 2) || "··"}
          </span>
        )}
      </span>
    </li>
  );
}

function fill(stack: StackItem[], min = 8) {
  if (!stack.length) return [];
  const out: { item: StackItem; real: boolean }[] = [];
  for (let i = 0; out.length < Math.max(min, stack.length); i++) {
    out.push({ item: stack[i % stack.length], real: i < stack.length });
  }
  return out;
}

export function FaixaDeTecnologias({ stack }: { stack: StackItem[] }) {
  const reduce = usePrefersReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const [tip, setTip] = useState<Tip | null>(null);
  const getIcon = useStackIcons();

  useGSAP(
    () => {
      if (reduce || !track.current) return;
      tween.current = gsap.to(track.current, { xPercent: -50, duration: 16, ease: "none", repeat: -1 });
      return () => {
        tween.current = null;
      };
    },
    { dependencies: [reduce, stack.length], scope: wrap },
  );

  const onTip = (name: string | null, el?: HTMLElement) => {
    if (!name || !el || !wrap.current) {
      setTip(null);
      tween.current?.resume();
      return;
    }
    const w = wrap.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setTip({ name, x: r.left + r.width / 2 - w.left });
    tween.current?.pause();
  };

  const set = fill(stack);

  return (
    <div>
      <p className="eyebrow mb-0.5 text-[11px] tracking-[0.18em]">stack</p>
      <div ref={wrap} className="relative">
        {tip && (
          <span
            aria-hidden
            style={{ left: tip.x }}
            className="pointer-events-none absolute bottom-[60px] z-10 -translate-x-1/2 rounded-lg bg-fg px-[9px] py-1 text-xs font-semibold whitespace-nowrap text-on-fg"
          >
            {tip.name}
          </span>
        )}
        <div className="relative h-[84px] overflow-hidden [mask-image:linear-gradient(90deg,transparent_0,black_14%,black_86%,transparent_100%)]">
          <ul ref={track} aria-label="Tecnologias" className="absolute bottom-1 left-0 flex w-max gap-2.5 pr-2.5">
            {set.map(({ item, real }, i) => (
              <Tile key={`a-${i}`} item={item} interactive={real} onTip={onTip} getIcon={getIcon} />
            ))}
            {!reduce &&
              set.map(({ item }, i) => (
                <Tile key={`b-${i}`} item={item} interactive={false} onTip={onTip} getIcon={getIcon} />
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
