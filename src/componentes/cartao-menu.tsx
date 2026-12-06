"use client";

import Link from "next/link";
import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Moon, Sun, Zap, ZapOff } from "lucide-react";
import { nav } from "@/content/site";
import { useTheme } from "@/componentes/provedores";
import {
  CONTENT_DELAY_S,
  CartaoMorfico,
  useCardWidth,
  useDismiss,
  useFocusOnOpen,
} from "@/componentes/cartao-morfico";
import { cn } from "@/lib/cn";
import { setReducedMotion, usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const CLOSED = { w: 52, h: 52 };
const OPEN_H = 340;

function isCurrent(href: string, pathname: string) {
  if (href === "/#projetos") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function CartaoMenu({
  open,
  reduce,
  pathname,
  onOpenChange,
}: {
  open: boolean;
  reduce: boolean;
  pathname: string;
  onOpenChange: (open: boolean) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const width = useCardWidth(300);
  const close = () => onOpenChange(false);

  useDismiss(open, cardRef, triggerRef, close);
  useFocusOnOpen(open, cardRef);

  const t = { duration: reduce ? 0 : open ? 0.52 : 0.38, ease: [0.65, 0, 0.35, 1] as const };
  const line = "absolute top-[25px] h-0.5 rounded-full bg-fg";

  return (
    <CartaoMorfico ref={cardRef} open={open} closed={CLOSED} opened={{ w: width, h: OPEN_H }} reduce={reduce}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="menu-card"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => onOpenChange(!open)}
        className="absolute top-0 right-0 z-10 size-[52px] cursor-pointer rounded-full transition-opacity duration-150 hover:opacity-70"
      >
        <motion.span
          aria-hidden
          className={line}
          initial={false}
          animate={open ? { y: 0, rotate: 45, width: 22, right: 15 } : { y: -7, rotate: 0, width: 22, right: 0 }}
          transition={t}
        />
        <motion.span
          aria-hidden
          className={line}
          initial={false}
          animate={open ? { opacity: 0, width: 0, right: 15 } : { opacity: 1, width: 15, right: 0 }}
          transition={t}
        />
        <motion.span
          aria-hidden
          className={line}
          initial={false}
          animate={open ? { y: 0, rotate: -45, width: 22, right: 15 } : { y: 7, rotate: 0, width: 8, right: 0 }}
          transition={t}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-card"
            data-card-content
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.12 } }}
            transition={{ duration: reduce ? 0 : 0.2, delay: reduce ? 0 : CONTENT_DELAY_S }}
            style={{ width }}
            className="absolute top-0 left-0"
          >
            <p className="eyebrow absolute top-[19px] left-[22px] text-[11px] tracking-[0.18em]">menu</p>

            <nav aria-label="Menu" className="px-2.5 pt-14 pb-2.5">
              <ul>
                {nav.map((item, i) => {
                  const current = isCurrent(item.href, pathname);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduce ? 0 : 0.3,
                        delay: reduce ? 0 : CONTENT_DELAY_S + 0.03 + i * 0.04,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={current ? "page" : undefined}
                        className="group flex items-center gap-3.5 rounded-[14px] px-3.5 py-3 transition-colors hover:bg-chip"
                      >
                        <span className="w-[22px] font-mono text-[11px] text-fg-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "min-w-0 flex-1 font-display text-[26px] leading-[1.1] tracking-[-0.02em]",
                            current ? "font-extrabold" : "font-medium",
                          )}
                        >
                          {item.label}
                        </span>
                        {current ? (
                          <span aria-hidden className="size-[7px] rounded-full bg-fg" />
                        ) : (
                          <ArrowUpRight
                            aria-hidden
                            size={18}
                            className="-translate-x-1.5 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                          />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div aria-hidden className="mx-3.5 my-2 h-px bg-line" />

              <div className="flex items-center justify-between gap-2 pt-1.5 pr-1.5 pb-1 pl-3.5">
                <Link href="/#contato" onClick={close} className="text-[15px] font-semibold">
                  Me contate →
                </Link>
                <div className="flex items-center gap-1.5">
                  <MotionToggle />
                  <ThemeToggle />
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </CartaoMorfico>
  );
}

const pill =
  "flex h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line text-[13px] font-medium transition-colors hover:bg-chip";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={dark}
      title="Alternar tema"
      className={cn(pill, "px-3")}
    >
      {dark ? <Moon size={14} strokeWidth={2} aria-hidden /> : <Sun size={14} strokeWidth={2} aria-hidden />}
      <span>
        <span className="sr-only">Tema </span>
        {dark ? "Escuro" : "Claro"}
      </span>
    </button>
  );
}

function MotionToggle() {
  const reduced = usePrefersReducedMotion();
  return (
    <button
      type="button"
      onClick={() => setReducedMotion(!reduced)}
      aria-pressed={reduced}
      aria-label="Reduzir animações"
      title={reduced ? "Animações reduzidas" : "Reduzir animações"}
      className={cn(pill, "w-[34px]")}
    >
      {reduced ? <ZapOff size={14} strokeWidth={2} aria-hidden /> : <Zap size={14} strokeWidth={2} aria-hidden />}
    </button>
  );
}
