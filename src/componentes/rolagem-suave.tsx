"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, refreshScrollTriggers } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function RolagemSuave() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    document.fonts?.ready.then(() => refreshScrollTriggers());
    const onEnd = (e: AnimationEvent) => {
      if ((e.target as Element).classList?.contains("page-in")) refreshScrollTriggers(0);
    };
    document.addEventListener("animationend", onEnd);
    return () => document.removeEventListener("animationend", onEnd);
  }, []);

  useEffect(() => {
    if (reduce) return;

    const lenis = new Lenis({ autoRaf: false, anchors: true });
    lenisRef.current = lenis;
    setLenis(lenis);

    const html = document.documentElement;
    let observer: MutationObserver | undefined;
    if (!html.hasAttribute("data-welcomed")) {
      lenis.stop();
      observer = new MutationObserver(() => {
        if (!html.hasAttribute("data-welcomed")) return;
        observer?.disconnect();
        lenis.start();
      });
      observer.observe(html, { attributes: true, attributeFilter: ["data-welcomed"] });
    }

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      observer?.disconnect();
      gsap.ticker.remove(raf);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, [reduce]);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
