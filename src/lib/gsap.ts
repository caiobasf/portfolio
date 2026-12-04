"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: "visibilitychange" });
}

let pending: gsap.core.Tween | null = null;
export function refreshScrollTriggers(delay = 0.15) {
  pending?.kill();
  pending = gsap.delayedCall(delay, () => {
    pending = null;
    ScrollTrigger.refresh();
  });
}

export { gsap, ScrollTrigger, useGSAP };
