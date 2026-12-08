"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const INTERVALO_MS = 4500;

export function GaleriaDoProjeto({ imagens, nome }: { imagens: string[]; nome: string }) {
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    if (imagens.length < 2) return;
    const id = setInterval(() => setAtual((i) => (i + 1) % imagens.length), INTERVALO_MS);
    return () => clearInterval(id);
  }, [imagens.length]);

  return (
    <>
      {imagens.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === atual ? `Tela ${i + 1} de ${nome}` : ""}
          aria-hidden={i !== atual}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-[1400ms] ease-in-out",
            i === atual ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
    </>
  );
}
