"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, refreshScrollTriggers, useGSAP } from "@/lib/gsap";

const STICKY_TOP_PX = 112;

export function LinhaDoTempo({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !fill.current || !dot.current) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.set(dot.current, { autoAlpha: 1 });
        const setDot = gsap.quickSetter(dot.current, "y", "px");
        const setFill = gsap.quickSetter(fill.current, "scaleY");

        const update = () => {
          const top = el.getBoundingClientRect().top;
          const rects = Array.from(el.querySelectorAll<HTMLElement>("[data-timeline-marker]")).map((m) =>
            m.getBoundingClientRect(),
          );
          if (!rects.length) return;
          const centers = rects.map((r) => r.top + r.height / 2 - top);
          const y = gsap.utils.clamp(
            centers[0],
            centers[centers.length - 1],
            STICKY_TOP_PX + rects[0].height / 2 - top,
          );
          setDot(y);
          setFill(y / el.offsetHeight);
        };

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onUpdate: update,
          onRefresh: update,
        });
        update();
        document.fonts?.ready.then(() => refreshScrollTriggers());
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [] },
  );

  return (
    <div ref={root} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-[calc(var(--timeline-left)+var(--timeline-gap)/2)] hidden w-px bg-line md:block"
      >
        <div ref={fill} className="absolute inset-0 origin-top bg-fg" style={{ transform: "scaleY(0)" }} />
      </div>
      <div
        aria-hidden="true"
        ref={dot}
        className="pointer-events-none absolute top-0 left-[calc(var(--timeline-left)+var(--timeline-gap)/2-5.5px)] -mt-[5.5px] hidden size-[11px] rounded-full bg-fg ring-4 ring-bg md:block"
      />
      {children}
    </div>
  );
}
