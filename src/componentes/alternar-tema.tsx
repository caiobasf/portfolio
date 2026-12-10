"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type PreferenciaDeTema } from "@/componentes/provedores";
import { cn } from "@/lib/cn";

const temas: Record<PreferenciaDeTema, { rotulo: string; Icone: typeof Monitor }> = {
  system: { rotulo: "Sistema", Icone: Monitor },
  light: { rotulo: "Claro", Icone: Sun },
  dark: { rotulo: "Escuro", Icone: Moon },
};

export function AlternarTema({ comTexto, className }: { comTexto?: boolean; className?: string }) {
  const { preferencia, alternarTema } = useTheme();
  const { rotulo, Icone } = temas[preferencia];
  const descricao = `Tema: ${rotulo.toLowerCase()}. Clique para alternar.`;

  return (
    <button
      type="button"
      onClick={alternarTema}
      aria-label={comTexto ? undefined : descricao}
      title={descricao}
      className={cn(
        "flex cursor-pointer items-center justify-center rounded-full border border-line text-[13px] font-medium transition-colors hover:bg-chip",
        comTexto ? "h-[34px] gap-1.5 px-3" : "size-11",
        className,
      )}
    >
      <Icone size={comTexto ? 14 : 18} strokeWidth={2} aria-hidden />
      {comTexto && (
        <span>
          <span className="sr-only">Tema: </span>
          {rotulo}
        </span>
      )}
    </button>
  );
}
