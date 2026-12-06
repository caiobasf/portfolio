"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { scrollToY } from "@/lib/lenis";
import { Logo } from "@/componentes/logo";
import { CartaoMenu } from "@/componentes/cartao-menu";
import { profile } from "@/content/site";

export function Cabecalho() {
  const pathname = usePathname();
  const reduce = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 120);
  });

  const hide = hidden && !open;

  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
      initial={false}
      animate={
        reduce
          ? { opacity: hide ? 0 : 1, visibility: hide ? "hidden" : "visible" }
          : { y: hide ? "-150%" : "0%" }
      }
      transition={{ duration: reduce ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-start justify-between px-5 pt-4 md:px-10 md:pt-6">
        <Link
          href="/"
          aria-label={`${profile.nickname} — ir para o início`}
          onClick={() => {
            if (pathname === "/") scrollToY(0);
          }}
          className="pointer-events-auto flex h-[52px] items-center rounded text-fg transition-opacity duration-150 hover:opacity-70 focus-visible:outline-offset-[6px]"
        >
          <Logo className="h-9 w-auto md:h-10" />
        </Link>

        <div className="relative size-[52px]">
          <CartaoMenu
            open={open}
            reduce={reduce}
            pathname={pathname}
            onOpenChange={(o) => setOpenedAt(o ? pathname : null)}
          />
        </div>
      </div>
    </motion.header>
  );
}
