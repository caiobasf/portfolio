"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/componentes/provedores";
import { cn } from "@/lib/cn";

export function AlternarTema({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={dark}
      title="Alternar tema"
      className={cn(
        "flex h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line px-3 text-[13px] font-medium transition-colors hover:bg-chip",
        className,
      )}
    >
      {dark ? <Moon size={14} strokeWidth={2} aria-hidden /> : <Sun size={14} strokeWidth={2} aria-hidden />}
      <span>
        <span className="sr-only">Tema </span>
        {dark ? "Escuro" : "Claro"}
      </span>
    </button>
  );
}
