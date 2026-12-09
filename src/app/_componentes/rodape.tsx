"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { profile } from "@/content/site";

const noop = () => () => {};
function useYear() {
  return useSyncExternalStore(noop, () => new Date().getFullYear(), () => 2026);
}

export function Rodape() {
  const year = useYear();

  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-8 lg:px-12 font-mono text-xs text-fg-muted">
        <p suppressHydrationWarning>
          © {year} {profile.name}. Todos os direitos reservados.
        </p>
        <Link href="/privacidade" className="underline-offset-4 transition-colors hover:text-fg hover:underline">
          Privacidade e cookies
        </Link>
      </div>
    </footer>
  );
}
