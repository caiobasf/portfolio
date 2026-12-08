export const mod = (i: number, n: number) => ((i % n) + n) % n;

export function wrapOffset(d: number, n: number) {
  const m = mod(d, n);
  return m > n / 2 ? m - n : m;
}

function table(a: number, t: readonly [number, number, number]) {
  if (a <= 1) return t[0] + (t[1] - t[0]) * a;
  if (a <= 2) return t[1] + (t[2] - t[1]) * (a - 1);
  return t[2];
}

const PEEK_PX = [0, 30, 54] as const;
const SCALE = [1, 0.96, 0.92] as const;
const OPACITY = [1, 1, 0] as const;
const VEIL = [0, 1, 1] as const;
const TAB_SHIFT_PERCENT = 22;

export type Frame = {
  card: { transform: string; opacity: string; zIndex: string; visibility: "visible" | "hidden" };
  veil: { opacity: string };
  image: { transform: string };
  text: { opacity: string; transform: string };
  tab: { opacity: string; transform: string; visibility: "visible" | "hidden" };
  active: boolean;
};

export function frame(off: number, spread = 1): Frame {
  const a = Math.abs(off);
  const active = a < 0.5;
  const z = String(Math.round(100 - a * 10));
  const y = -table(a, PEEK_PX) * spread;
  const scale = 1 - (1 - table(a, SCALE)) * spread;

  return {
    card: {
      transform: `translate3d(0,${y.toFixed(2)}px,0) scale(${scale.toFixed(4)})`,
      opacity: table(a, OPACITY).toFixed(3),
      zIndex: z,
      visibility: a < 1.99 ? "visible" : "hidden",
    },
    veil: { opacity: table(a, VEIL).toFixed(3) },
    image: { transform: `translate3d(${(off * -4).toFixed(3)}%,0,0)` },
    text: {
      opacity: Math.max(0, 1 - a * 2.4).toFixed(3),
      transform: `translate3d(0,${(Math.min(a * 2.4, 1) * 22).toFixed(2)}px,0)`,
    },
    tab: {
      opacity: (Math.min(1, a * 2) * spread).toFixed(3),
      transform: `translate3d(${(off * TAB_SHIFT_PERCENT).toFixed(2)}%,0,0)`,
      visibility: active ? "hidden" : "visible",
    },
    active,
  };
}
