"use client";

import { useSyncExternalStore } from "react";

const ATTR = "data-motion";
const KEY = "motion";

export const isReducedMotion = () =>
  typeof document !== "undefined" && document.documentElement.getAttribute(ATTR) === "reduced";

export function setReducedMotion(reduced: boolean) {
  const html = document.documentElement;
  if (reduced) html.setAttribute(ATTR, "reduced");
  else html.removeAttribute(ATTR);
  try {
    localStorage.setItem(KEY, reduced ? "reduced" : "full");
  } catch {}
}

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: [ATTR] });
  return () => mo.disconnect();
};

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, isReducedMotion, () => false);
}
