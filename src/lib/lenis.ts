import type Lenis from "lenis";

const VELOCIDADE_MEDIA_PX_POR_SEGUNDO = 2600;
const DURACAO_MINIMA_S = 0.6;
const DURACAO_MAXIMA_S = 2.2;

const aceleraEDesacelera = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

export function rolarAte(alvo: HTMLElement) {
  if (!instance) return false;
  const margem = parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0;
  const distancia = Math.abs(alvo.getBoundingClientRect().top - margem);
  const duration = Math.min(DURACAO_MAXIMA_S, Math.max(DURACAO_MINIMA_S, distancia / VELOCIDADE_MEDIA_PX_POR_SEGUNDO));
  instance.scrollTo(alvo, { duration, easing: aceleraEDesacelera });
  return true;
}
