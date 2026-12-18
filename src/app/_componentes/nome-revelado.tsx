"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { hero } from "@/content/site";

const [primeiroNome, ...sobrenomes] = hero.nomeCompleto.split(" ");
const partes = sobrenomes.map((palavra, i) => ({
  inicial: palavra[0],
  resto: palavra.slice(1) + (i < sobrenomes.length - 1 ? " " : ""),
}));

const suave = "duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]";

export function NomeRevelado() {
  const restos = useRef<(HTMLSpanElement | null)[]>([]);
  const [larguras, setLarguras] = useState<number[]>(() => partes.map(() => 0));

  useLayoutEffect(() => {
    const medir = () => {
      const novas = restos.current.map((el) => el?.offsetWidth ?? 0);
      setLarguras((atuais) => (novas.every((l, i) => l === atuais[i]) ? atuais : novas));
    };
    medir();
    document.fonts.ready.then(medir);
    const observador = new ResizeObserver(medir);
    restos.current.forEach((el) => el && observador.observe(el));
    return () => observador.disconnect();
  }, []);

  const total = larguras.reduce((soma, l) => soma + l, 0);
  const deslocamento = (i: number) => total / 2 - larguras.slice(0, i).reduce((soma, l) => soma + l, 0);

  return (
    <span
      tabIndex={0}
      className="group my-3 block cursor-help rounded-md font-display text-[clamp(15px,4.4vw,22px)] leading-[1.3] font-extrabold tracking-[-0.02em] whitespace-pre [font-stretch:118%] outline-offset-4"
    >
      <span className="sr-only">{hero.nomeCompleto}</span>
      <span
        aria-hidden
        className={`inline-block scale-[1.6] transition-transform ${suave} group-hover:scale-100 group-focus:scale-100`}
      >
        <span
          className={`inline-block translate-x-(--x) transition-transform ${suave} group-hover:translate-x-0 group-focus:translate-x-0`}
          style={{ "--x": `${total / 2}px` } as React.CSSProperties}
        >
          {primeiroNome}{" "}
        </span>
        {partes.map((parte, i) => (
          <span
            key={parte.inicial + i}
            className={`inline-block translate-x-(--x) transition-transform ${suave} group-hover:translate-x-0 group-focus:translate-x-0`}
            style={{ "--x": `${deslocamento(i)}px`, transitionDelay: `${i * 90}ms` } as React.CSSProperties}
          >
            {parte.inicial}
            <span
              ref={(el) => {
                restos.current[i] = el;
              }}
              className={`inline-block -translate-x-2 opacity-0 transition-[opacity,transform] ${suave} group-hover:translate-x-0 group-hover:opacity-100 group-focus:translate-x-0 group-focus:opacity-100`}
              style={{ transitionDelay: `${i * 90 + 150}ms` }}
            >
              {parte.resto}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
