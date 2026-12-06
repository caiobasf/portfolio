"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { greetings } from "@/content/site";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const FIRST_HOLD = 550;
const STEP = 170;
const TOTAL = 3000;
const EXIT_DELAY = 300;

const ease = [0.76, 0, 0.24, 1] as const;

export function TelaDeBoasVindas() {
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(true);
  const [index, setIndex] = useState(0);
  const greetingRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    greetingRef.current?.animate(
      [
        { opacity: 0, transform: "translateY(8px)", filter: "blur(4px)" },
        { opacity: 1, transform: "none", filter: "none" },
      ],
      { duration: 120, easing: "ease-out" },
    );
  }, [index, reduce]);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-welcomed")) {
      setActive(false);
      return;
    }

    const total = reduce ? 1200 : TOTAL;
    const step = reduce ? 90 : STEP;
    const first = reduce ? 200 : FIRST_HOLD;
    const start = performance.now();
    let raf = 0;
    let lastIndex = 0;
    let exitTimer: ReturnType<typeof setTimeout>;

    const tick = (now: number) => {
      const t = now - start;
      const p = Math.min(t / total, 1);
      const value = Math.round((1 - Math.pow(1 - p, 3)) * 100);
      if (counterRef.current) counterRef.current.textContent = `${value}%`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${value / 100})`;
      const i = Math.min(t < first ? 0 : 1 + Math.floor((t - first) / step), greetings.length - 1);
      if (i !== lastIndex) {
        lastIndex = i;
        setIndex(i);
      }
      if (p < 1) raf = requestAnimationFrame(tick);
      else exitTimer = setTimeout(() => setActive(false), EXIT_DELAY);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
    };
  }, [reduce]);

  const finish = () => {
    try {
      sessionStorage.setItem("welcomed", "1");
    } catch {}
    document.documentElement.setAttribute("data-welcomed", "");
  };

  return (
    <AnimatePresence onExitComplete={finish}>
      {active && (
        <motion.div
          data-welcome
          key="welcome"
          role="status"
          aria-label="Carregando"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg text-fg"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease }}
        >
          <motion.div
            className="flex items-center gap-3.5 font-display text-4xl leading-[1.1] font-bold tracking-[-0.02em] [font-stretch:112%] sm:text-[56px]"
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.4, ease }}
          >
            <span className="size-2 rounded-full bg-fg sm:size-[9px]" />
            <span ref={greetingRef}>{greetings[index]}</span>
          </motion.div>

          <div
            ref={counterRef}
            className="absolute right-6 bottom-6 font-display text-6xl leading-none font-extrabold tracking-[-0.04em] tabular-nums [font-stretch:125%] sm:right-12 sm:bottom-8 sm:text-[120px]"
          >
            0%
          </div>

          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-line">
            <div ref={barRef} className="h-full origin-left scale-x-0 bg-fg" />
          </div>

          <svg
            className="pointer-events-none absolute top-full left-0 h-24 w-full fill-bg"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d="M0 0 H100 Q50 10 0 0Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
