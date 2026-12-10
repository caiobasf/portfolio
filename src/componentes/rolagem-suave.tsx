"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, refreshScrollTriggers } from "@/lib/gsap";
import { rolarAte, setLenis } from "@/lib/lenis";

export function RolagemSuave() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.fonts?.ready.then(() => refreshScrollTriggers());
    const onEnd = (e: AnimationEvent) => {
      if ((e.target as Element).classList?.contains("page-in")) refreshScrollTriggers(0);
    };
    document.addEventListener("animationend", onEnd);
    return () => document.removeEventListener("animationend", onEnd);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false, respectReducedMotion: false });
    lenisRef.current = lenis;
    setLenis(lenis);

    const aoClicarNoLink = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      const destino = new URL(link.href, window.location.href);
      if (destino.origin !== window.location.origin || destino.pathname !== window.location.pathname) return;
      const alvo = destino.hash ? document.getElementById(decodeURIComponent(destino.hash.slice(1))) : null;
      if (!alvo) return;
      if (rolarAte(alvo)) e.preventDefault();
    };
    document.addEventListener("click", aoClicarNoLink, true);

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
      document.removeEventListener("click", aoClicarNoLink, true);
      observer?.disconnect();
      gsap.ticker.remove(raf);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
