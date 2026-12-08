"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

const INTERVALO_MS = 4500;
const ZOOM_IN = 1.2;
const DURACAO_ZOOM_IN = 1.3;
const MARGEM_AFASTADO = 0.94;

type Modo = "repouso" | "afastado" | "aproximado";

type Movedor = {
  foto: HTMLImageElement;
  x: (valor: number) => void;
  y: (valor: number) => void;
};

export function GaleriaDoProjeto({ imagens, nome, ativa }: { imagens: string[]; nome: string; ativa: boolean }) {
  const [atual, setAtual] = useState(0);
  const [parada, setParada] = useState(false);
  const [aproximada, setAproximada] = useState(false);
  const modo = useRef<Modo>("repouso");
  const ultimo = useRef({ x: 0, y: 0 });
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

  const mostrarInteira = contextSafe((foto: HTMLImageElement) => {
    const el = raiz.current;
    if (!el) return;
    const escala = Math.min(el.clientWidth / foto.offsetWidth, el.clientHeight / foto.offsetHeight) * MARGEM_AFASTADO;
    gsap.to(foto, { scale: escala, duration: 0.7, ease: "power3.out", overwrite: "auto" });
  });

  const posicionar = (clientX: number, clientY: number) => {
    const m = movedor.current;
    const el = raiz.current;
    if (!m || !el) return;
    const caixa = el.getBoundingClientRect();
    const fx = gsap.utils.clamp(0, 1, (clientX - caixa.left) / caixa.width);
    const fy = gsap.utils.clamp(0, 1, (clientY - caixa.top) / caixa.height);
    const escala = Number(gsap.getProperty(m.foto, "scale"));
    ultimo.current = { x: clientX, y: clientY };
    m.x((0.5 - fx) * Math.max(0, m.foto.offsetWidth * escala - caixa.width));
    m.y((0.5 - fy) * Math.max(0, m.foto.offsetHeight * escala - caixa.height));
  };

  const entrar = contextSafe((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const foto = fotos.current[atual];
    if (!foto || !naturais.current[atual]) return;
    setParada(true);
    modo.current = "afastado";
    const config = { duration: 0.7, ease: "power3.out" };
    movedor.current = { foto, x: gsap.quickTo(foto, "x", config), y: gsap.quickTo(foto, "y", config) };
    mostrarInteira(foto);
  });

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    if (modo.current === "aproximado") posicionar(e.clientX, e.clientY);
  };

  const clicar = contextSafe((e: MouseEvent<HTMLDivElement>) => {
    const m = movedor.current;
    if (!m || modo.current === "repouso") return;
    if (modo.current === "afastado") {
      modo.current = "aproximado";
      setAproximada(true);
      ultimo.current = { x: e.clientX, y: e.clientY };
      gsap.to(m.foto, {
        scale: ZOOM_IN,
        duration: DURACAO_ZOOM_IN,
        ease: "power2.inOut",
        overwrite: "auto",
        onUpdate: () => posicionar(ultimo.current.x, ultimo.current.y),
      });
      return;
    }
    modo.current = "afastado";
    setAproximada(false);
    m.x(0);
    m.y(0);
    mostrarInteira(m.foto);
  });

  const sair = contextSafe(() => {
    const m = movedor.current;
    if (!m) return;
    movedor.current = null;
    modo.current = "repouso";
    setAproximada(false);
    m.x(0);
    m.y(0);
    gsap.to(m.foto, { scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
    setParada(false);
  });

  return (
    <div
      ref={raiz}
      onPointerEnter={entrar}
      onPointerMove={mover}
      onPointerLeave={sair}
      onClick={clicar}
      className={cn("absolute inset-0", parada && (aproximada ? "cursor-zoom-out" : "cursor-zoom-in"))}
    >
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
