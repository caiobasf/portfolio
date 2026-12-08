"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

const INTERVALO_MS = 4500;
const ZOOM = 1.18;

type Movedor = {
  foto: HTMLImageElement;
  x: (valor: number) => void;
  y: (valor: number) => void;
};

export function GaleriaDoProjeto({ imagens, nome, ativa }: { imagens: string[]; nome: string; ativa: boolean }) {
  const [atual, setAtual] = useState(0);
  const [parada, setParada] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const fotos = useRef<(HTMLImageElement | null)[]>([]);
  const naturais = useRef<({ largura: number; altura: number } | null)[]>([]);
  const movedor = useRef<Movedor | null>(null);

  useEffect(() => {
    if (!ativa || parada || imagens.length < 2) return;
    const id = setInterval(() => setAtual((i) => (i + 1) % imagens.length), INTERVALO_MS);
    return () => clearInterval(id);
  }, [ativa, parada, imagens.length]);

  const { contextSafe } = useGSAP(
    () => {
      const el = raiz.current;
      if (!el) return;

      const ajustar = () => {
        const largura = el.clientWidth;
        const altura = el.clientHeight;
        if (!largura || !altura) return;
        fotos.current.forEach((foto, i) => {
          const natural = naturais.current[i];
          if (!foto || !natural) return;
          const escala = Math.max(largura / natural.largura, altura / natural.altura);
          gsap.set(foto, {
            width: natural.largura * escala,
            height: natural.altura * escala,
            left: "50%",
            top: "50%",
            xPercent: -50,
            yPercent: -50,
          });
        });
      };

      const registrar = (foto: HTMLImageElement, i: number) => {
        if (!foto.naturalWidth) return;
        naturais.current[i] = { largura: foto.naturalWidth, altura: foto.naturalHeight };
        ajustar();
      };

      const ouvintes = fotos.current.map((foto, i) => {
        if (!foto) return null;
        const aoCarregar = () => registrar(foto, i);
        foto.addEventListener("load", aoCarregar);
        if (foto.complete) registrar(foto, i);
        return () => foto.removeEventListener("load", aoCarregar);
      });

      const observador = new ResizeObserver(ajustar);
      observador.observe(el);

      return () => {
        observador.disconnect();
        ouvintes.forEach((remover) => remover?.());
      };
    },
    { scope: raiz, dependencies: [imagens.length] },
  );

  const entrar = contextSafe((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const foto = fotos.current[atual];
    if (!foto || !naturais.current[atual]) return;
    setParada(true);
    const config = { duration: 0.7, ease: "power3.out" };
    movedor.current = { foto, x: gsap.quickTo(foto, "x", config), y: gsap.quickTo(foto, "y", config) };
    gsap.to(foto, { scale: ZOOM, duration: 0.6, ease: "power3.out", overwrite: "auto" });
  });

  const mover = contextSafe((e: PointerEvent<HTMLDivElement>) => {
    const m = movedor.current;
    const el = raiz.current;
    if (!m || !el) return;
    const caixa = el.getBoundingClientRect();
    const fx = gsap.utils.clamp(0, 1, (e.clientX - caixa.left) / caixa.width);
    const fy = gsap.utils.clamp(0, 1, (e.clientY - caixa.top) / caixa.height);
    m.x((0.5 - fx) * (m.foto.offsetWidth * ZOOM - caixa.width));
    m.y((0.5 - fy) * (m.foto.offsetHeight * ZOOM - caixa.height));
  });

  const sair = contextSafe(() => {
    const m = movedor.current;
    if (!m) return;
    movedor.current = null;
    m.x(0);
    m.y(0);
    gsap.to(m.foto, { scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
    setParada(false);
  });

  return (
    <div ref={raiz} onPointerEnter={entrar} onPointerMove={mover} onPointerLeave={sair} className="absolute inset-0">
      {imagens.map((src, i) => (
        <img
          key={src}
          ref={(el) => {
            fotos.current[i] = el;
          }}
          src={src}
          alt={i === atual ? `Tela ${i + 1} de ${nome}` : ""}
          aria-hidden={i !== atual}
          draggable={false}
          className={cn(
            "absolute inset-0 size-full max-w-none object-cover transition-opacity duration-[1400ms] ease-in-out will-change-transform",
            i === atual ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
    </div>
  );
}
