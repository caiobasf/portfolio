"use client";

import { motion } from "motion/react";
import type { VolunteerItem } from "@/content/site";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function ItemVoluntariado({ item }: { item: VolunteerItem }) {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduce ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-3 border-t border-line py-7 sm:flex-row sm:gap-8"
    >
      <span className="w-40 shrink-0 font-mono text-xs text-fg-muted sm:pt-1.5">{item.period}</span>
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-xl leading-7 font-semibold [font-stretch:105%]">
          {item.role} · {item.organization}
        </h2>
        {item.highlights.length > 0 && (
          <ul className="mt-2.5 flex list-disc flex-col gap-1.5 pl-[18px] text-sm leading-[22px] text-fg-muted">
            {item.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
}
