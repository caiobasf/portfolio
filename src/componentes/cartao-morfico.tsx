"use client";

import { useEffect, useSyncExternalStore, type ComponentProps, type ReactNode, type RefObject } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

export const MORPH_EASE = [0.65, 0, 0.35, 1] as const;
export const OPEN_S = 0.52;
export const CLOSE_S = 0.38;
export const CONTENT_DELAY_S = 0.23;

const subscribe = (cb: () => void) => {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
};

export function useCardWidth(max: number) {
  const vw = useSyncExternalStore(
    subscribe,
    () => document.documentElement.clientWidth,
    () => max + 40,
  );
  return Math.min(max, vw - 40);
}

export function useDismiss(
  open: boolean,
  cardRef: RefObject<HTMLElement | null>,
  triggerRef: RefObject<HTMLElement | null>,
  onClose: () => void,
) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!cardRef.current?.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onClose();
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, cardRef, triggerRef, onClose]);
}

export function useFocusOnOpen(open: boolean, cardRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      cardRef.current
        ?.querySelector<HTMLElement>("[data-card-content] a[href]")
        ?.focus({ preventScroll: true });
    }, 280);
    return () => clearTimeout(t);
  }, [open, cardRef]);
}

type Size = { w: number; h: number };

type MorphCardProps = Omit<ComponentProps<typeof motion.div>, "animate" | "initial" | "transition" | "children"> & {
  children: ReactNode;
  open: boolean;
  closed: Size;
  opened: Size;
  reduce: boolean;
};

export function CartaoMorfico({ open, closed, opened, reduce, className, children, ...rest }: MorphCardProps) {
  const size = open ? opened : closed;
  const dur = reduce ? 0 : open ? OPEN_S : CLOSE_S;
  const radius = open ? 22 : 26;

  return (
    <motion.div
      initial={false}
      animate={{ width: size.w, height: size.h }}
      transition={{ duration: dur, ease: MORPH_EASE }}
      className={cn("pointer-events-auto absolute top-0 right-0", open ? "z-20" : "z-10", className)}
      {...rest}
    >
      <motion.span
        aria-hidden
        initial={false}
        animate={{ opacity: open ? 1 : 0, borderRadius: radius }}
        transition={{
          opacity: { duration: dur / 3, delay: open ? 0 : (dur * 2) / 3, ease: "linear" },
          borderRadius: { duration: dur, ease: MORPH_EASE },
        }}
        className="pointer-events-none absolute inset-0 border border-line bg-glass shadow-soft backdrop-blur-xl"
      />
      <motion.div
        initial={false}
        animate={{ borderRadius: radius }}
        transition={{ duration: dur, ease: MORPH_EASE }}
        className="absolute inset-0 overflow-hidden"
      >
        <motion.span
          aria-hidden
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: dur, ease: MORPH_EASE }}
          className="pointer-events-none absolute inset-0 bg-bg-elevated"
        />
        {children}
      </motion.div>
    </motion.div>
  );
}
