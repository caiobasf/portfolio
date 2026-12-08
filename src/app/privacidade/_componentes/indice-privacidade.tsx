"use client";

import { useEffect, useState } from "react";
import { getLenis } from "@/lib/lenis";
import { cn } from "@/lib/cn";

const DESLOCAMENTO_DO_TOPO = 110;

export function IndicePrivacidade({ itens }: { itens: { id: string; titulo: string }[] }) {
  const [ativo, setAtivo] = useState(itens[0]?.id ?? "");

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas.find((e) => e.isIntersecting);
        if (visivel) setAtivo(visivel.target.id.replace("privacidade-", ""));
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    itens.forEach((item) => {
      const secao = document.getElementById(`privacidade-${item.id}`);
      if (secao) observador.observe(secao);
    });
    return () => observador.disconnect();
  }, [itens]);

  const ir = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const alvo = document.getElementById(`privacidade-${id}`);
    if (!alvo) return;
    e.preventDefault();
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(alvo, { offset: -DESLOCAMENTO_DO_TOPO });
    else window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY - DESLOCAMENTO_DO_TOPO });
    setAtivo(id);
  };

  return (
    <nav aria-label="Seções da página" className="sticky top-28 hidden self-start lg:block">
      <p className="eyebrow mb-4 text-[11px]">nesta página</p>
      <ul className="flex flex-col border-l border-line">
        {itens.map((item) => (
          <li key={item.id}>
            <a
              href={`#privacidade-${item.id}`}
              onClick={(e) => ir(e, item.id)}
              aria-current={ativo === item.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1.5 pl-4 text-sm leading-snug transition-colors",
                ativo === item.id
                  ? "border-fg font-medium text-fg"
                  : "border-transparent text-fg-muted hover:text-fg",
              )}
            >
              {item.titulo}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
