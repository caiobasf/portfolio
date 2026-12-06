"use client";

import { useEffect, useRef, useState } from "react";
import type { StackIcon } from "@/lib/stack-icons";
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
  const wrap = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);
  const getIcon = useStackIcons();

  const onTip = (name: string | null, el?: HTMLElement) => {
    if (!name || !el || !wrap.current) {
      setTip(null);
      return;
    }
    const w = wrap.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setTip({ name, x: r.left + r.width / 2 - w.left });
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
        <div className="relative h-[84px] overflow-hidden">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[14%] bg-linear-to-r from-bg-elevated to-transparent"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[14%] bg-linear-to-l from-bg-elevated to-transparent"
          />
          <ul
            aria-label="Tecnologias"
            data-paused={tip ? "" : undefined}
            className="marquee-track absolute bottom-1 left-0 flex w-max gap-2.5 pr-2.5"
          >
            {set.map(({ item, real }, i) => (
              <Tile key={`a-${i}`} item={item} interactive={real} onTip={onTip} getIcon={getIcon} />
            ))}
            {set.map(({ item }, i) => (
              <Tile key={`b-${i}`} item={item} interactive={false} onTip={onTip} getIcon={getIcon} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
