"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

const INTERVALO_MS = 4500;
const ZOOM_IN = 1.2;
const DURACAO_ZOOM_IN = 1.3;
const MARGEM_AFASTADO = 0.86;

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
  const raiz = useRef<HTMLDivElement>(null);
  const fotos = useRef<(HTMLImageElement | null)[]>([]);
  const atualRef = useRef(0);

  useEffect(() => {
    atualRef.current = atual;
  }, [atual]);

  useEffect(() => {
    if (!ativa || parada || imagens.length < 2) return;
    const id = setInterval(() => setAtual((i) => (i + 1) % imagens.length), INTERVALO_MS);
    return () => clearInterval(id);
  }, [ativa, parada, imagens.length]);

  useGSAP(
    (_, contextSafe) => {
      const el = raiz.current;
      if (!el || !contextSafe) return;

      const naturais: ({ largura: number; altura: number } | null)[] = [];
      let modo: Modo = "repouso";
      let movedor: Movedor | null = null;
      let ultimo = { x: 0, y: 0 };

      const ajustar = () => {
        const largura = el.clientWidth;
        const altura = el.clientHeight;
        if (!largura || !altura) return;
        fotos.current.forEach((foto, i) => {
          const natural = naturais[i];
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
        naturais[i] = { largura: foto.naturalWidth, altura: foto.naturalHeight };
        ajustar();
      };

      const removedores = fotos.current.map((foto, i) => {
        if (!foto) return null;
        const aoCarregar = () => registrar(foto, i);
        foto.addEventListener("load", aoCarregar);
        if (foto.complete) registrar(foto, i);
        return () => foto.removeEventListener("load", aoCarregar);
      });

      const observador = new ResizeObserver(ajustar);
      observador.observe(el);

      const mostrarInteira = (foto: HTMLImageElement) => {
        const escala =
          Math.min(el.clientWidth / foto.offsetWidth, el.clientHeight / foto.offsetHeight) * MARGEM_AFASTADO;
        gsap.to(foto, { scale: escala, duration: 0.7, ease: "power3.out", overwrite: "auto" });
      };

      const posicionar = (clientX: number, clientY: number) => {
        if (!movedor) return;
        const caixa = el.getBoundingClientRect();
        const fx = gsap.utils.clamp(0, 1, (clientX - caixa.left) / caixa.width);
        const fy = gsap.utils.clamp(0, 1, (clientY - caixa.top) / caixa.height);
        const escala = Number(gsap.getProperty(movedor.foto, "scale"));
        ultimo = { x: clientX, y: clientY };
        movedor.x((0.5 - fx) * Math.max(0, movedor.foto.offsetWidth * escala - caixa.width));
        movedor.y((0.5 - fy) * Math.max(0, movedor.foto.offsetHeight * escala - caixa.height));
      };

      const entrar = contextSafe((e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const i = atualRef.current;
        const foto = fotos.current[i];
        if (!foto || !naturais[i]) return;
        setParada(true);
        modo = "afastado";
        const config = { duration: 0.7, ease: "power3.out" };
        movedor = { foto, x: gsap.quickTo(foto, "x", config), y: gsap.quickTo(foto, "y", config) };
        mostrarInteira(foto);
      });

      const mover = (e: PointerEvent) => {
        if (modo === "aproximado") posicionar(e.clientX, e.clientY);
      };

      const clicar = contextSafe((e: MouseEvent) => {
        if (!movedor || modo === "repouso") return;
        if (modo === "afastado") {
          modo = "aproximado";
          setAproximada(true);
          ultimo = { x: e.clientX, y: e.clientY };
          gsap.to(movedor.foto, {
            scale: ZOOM_IN,
            duration: DURACAO_ZOOM_IN,
            ease: "power2.inOut",
            overwrite: "auto",
            onUpdate: () => posicionar(ultimo.x, ultimo.y),
          });
          return;
        }
        modo = "afastado";
        setAproximada(false);
        movedor.x(0);
        movedor.y(0);
        mostrarInteira(movedor.foto);
      });

      const sair = contextSafe(() => {
        if (!movedor) return;
        const foto = movedor.foto;
        movedor.x(0);
        movedor.y(0);
        movedor = null;
        modo = "repouso";
        setAproximada(false);
        gsap.to(foto, { scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
        setParada(false);
      });

      el.addEventListener("pointerenter", entrar);
      el.addEventListener("pointermove", mover);
      el.addEventListener("pointerleave", sair);
      el.addEventListener("click", clicar);

      return () => {
        el.removeEventListener("pointerenter", entrar);
        el.removeEventListener("pointermove", mover);
        el.removeEventListener("pointerleave", sair);
        el.removeEventListener("click", clicar);
        observador.disconnect();
        removedores.forEach((remover) => remover?.());
      };
    },
    { scope: raiz, dependencies: [imagens.length] },
  );

  return (
    <div ref={raiz} className={cn("absolute inset-0", parada && (aproximada ? "cursor-zoom-out" : "cursor-zoom-in"))}>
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
