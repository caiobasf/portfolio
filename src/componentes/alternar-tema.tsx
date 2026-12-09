"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/componentes/provedores";
import { cn } from "@/lib/cn";

export function AlternarTema({ comTexto, className }: { comTexto?: boolean; className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const escuro = theme === "dark";
  const Icone = escuro ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={escuro}
      aria-label={comTexto ? undefined : "Alternar tema"}
      title="Alternar tema"
      className={cn(
        "flex cursor-pointer items-center justify-center rounded-full border border-line text-[13px] font-medium transition-colors hover:bg-chip",
        comTexto ? "h-[34px] gap-1.5 px-3" : "size-11",
        className,
      )}
    >
      <Icone size={comTexto ? 14 : 18} strokeWidth={2} aria-hidden />
      {comTexto && (
        <span>
          <span className="sr-only">Tema </span>
          {escuro ? "Escuro" : "Claro"}
        </span>
      )}
    </button>
  );
}
