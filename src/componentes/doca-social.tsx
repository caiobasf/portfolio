"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { socials, type SocialKey } from "@/content/site";
import { IconeGitHub, IconeGmail, IconeInstagram, IconeLinkedIn } from "@/componentes/icones";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const BASE = 44;
const HOVER_PEAK = 62;
const CLICK_PEAK = 72;
const CLICK_MS = 520;
const LIFT = 12;
const GAP = 8;
const SPREAD = 2.2;
const spring = { mass: 0.1, stiffness: 170, damping: 14 };

const socialIcon: Record<SocialKey, React.ComponentType<{ className?: string }>> = {
  github: IconeGitHub,
  linkedin: IconeLinkedIn,
  gmail: IconeGmail,
  instagram: IconeInstagram,
};

export function DocaSocial() {
  const reduce = usePrefersReducedMotion();
  const n = socials.length;
  const center = useMotionValue(Infinity);
  const peak = useMotionValue(HOVER_PEAK);
  const lift = useMotionValue(1);
  const [near, setNear] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const hoverCenter = useRef(Infinity);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(center, "change", (c) => {
    setNear(Number.isFinite(c) ? Math.min(n - 1, Math.max(0, Math.round(c))) : null);
  });

  const indexAt = (clientX: number) => {
    const cx = document.documentElement.clientWidth / 2;
    return (clientX - cx) / (BASE + GAP) + (n - 1) / 2;
  };

  const press = (i: number, pointerType: string) => {
    if (reduce) return;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    center.set(i);
    peak.set(CLICK_PEAK);
    lift.set(1.4);
    clickTimer.current = setTimeout(() => {
      peak.set(HOVER_PEAK);
      lift.set(1);
      center.set(pointerType === "mouse" ? hoverCenter.current : Infinity);
    }, CLICK_MS);
  };

  const shown = focused ?? near;

  return (
    <div
      data-dock
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center sm:bottom-6"
    >
      <motion.nav
        aria-label="Redes sociais"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || reduce) return;
          const c = indexAt(e.clientX);
          hoverCenter.current = c;
          if (!clickTimer.current || peak.get() === HOVER_PEAK) center.set(c);
        }}
        onPointerLeave={() => {
          hoverCenter.current = Infinity;
          if (peak.get() === HOVER_PEAK) center.set(Infinity);
        }}
        initial={reduce ? false : { y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 26 }}
        className="pointer-events-auto flex h-[60px] items-end gap-2 rounded-full border border-line bg-glass px-2.5 pb-2 shadow-soft backdrop-blur-xl"
      >
        {socials.map((s, i) => {
          const Icon = socialIcon[s.key];
          return (
            <DockItem
              key={s.key}
              index={i}
              id={s.key}
              center={center}
              peak={peak}
              lift={lift}
              reduce={reduce}
              label={s.label}
              href={s.href}
              shown={shown === i}
              onPress={press}
              onFocusItem={(e) => {
                setFocused(i);
                if (!reduce && e.currentTarget.matches(":focus-visible")) center.set(i);
              }}
              onBlurItem={() => {
                setFocused(null);
                if (!reduce && hoverCenter.current === Infinity && peak.get() === HOVER_PEAK) center.set(Infinity);
              }}
            >
              <Icon className="size-[45%]" />
            </DockItem>
          );
        })}
      </motion.nav>
    </div>
  );
}

type DockItemProps = {
  index: number;
  id: string;
  center: MotionValue<number>;
  peak: MotionValue<number>;
  lift: MotionValue<number>;
  reduce: boolean;
  label: string;
  href: string;
  shown: boolean;
  children: React.ReactNode;
  onPress: (index: number, pointerType: string) => void;
  onFocusItem: (e: React.FocusEvent<HTMLElement>) => void;
  onBlurItem: () => void;
};

function DockItem({
  index,
  id,
  center,
  peak,
  lift,
  reduce,
  label,
  href,
  shown,
  children,
  onPress,
  onFocusItem,
  onBlurItem,
}: DockItemProps) {
  const f = useTransform(center, (c) => Math.max(0, 1 - Math.abs(index - c) / SPREAD));
  const size = useSpring(useTransform([f, peak], ([ff, p]: number[]) => BASE + (p - BASE) * ff), spring);
  const y = useSpring(useTransform([f, lift], ([ff, l]: number[]) => -LIFT * ff * l), spring);

  return (
    <motion.div data-dock-item={id} style={{ y }} className="relative flex flex-col items-center">
      <AnimatePresence>
        {shown && (
          <motion.span
            initial={{ opacity: 0, y: 6, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 4, x: "-50%" }}
            transition={{ duration: reduce ? 0 : 0.15 }}
            className="pointer-events-none absolute -top-10 left-1/2 rounded-lg border border-line bg-bg-elevated px-2.5 py-1 text-xs whitespace-nowrap text-fg shadow-soft"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      <a
        href={href}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel="noreferrer"
        aria-label={label}
        onPointerDown={(e) => onPress(index, e.pointerType)}
        onFocus={onFocusItem}
        onBlur={onBlurItem}
        className="block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        <motion.span
          style={{ width: size, height: size }}
          whileTap={reduce ? undefined : { scale: 0.92 }}
          className={`grid place-items-center rounded-full bg-fg text-on-fg transition-shadow duration-200 ${
            shown ? "ring-[6px] ring-line" : "ring-0 ring-transparent"
          }`}
        >
          {children}
        </motion.span>
      </a>
    </motion.div>
  );
}
