"use client";

import { redefinirEscolhaDeCookies } from "@/componentes/barra-de-cookies";

export function BotaoRedefinirCookies({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={redefinirEscolhaDeCookies}
      className="mt-6 h-10 cursor-pointer rounded-full border border-line px-5 text-sm font-medium transition-colors hover:bg-chip"
    >
      {children}
    </button>
  );
}
