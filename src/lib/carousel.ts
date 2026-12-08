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

const SHIFT_PERCENT = [0, 72, 126] as const;
const SCALE = [1, 0.84, 0.7] as const;
const TILT_DEG = [0, 30, 44] as const;
const VEIL = [0, 0.5, 0.85] as const;

export type Frame = {
  card: { transform: string; opacity: string; zIndex: string; visibility: "visible" | "hidden" };
  veil: { opacity: string };
  text: { opacity: string; transform: string };
  content: { opacity: string };
  backdrop: { opacity: string };
  active: boolean;
};

export function frame(off: number, spread = 1): Frame {
  const a = Math.abs(off);
  const side = Math.sign(off);
  const active = a < 0.5;
  const z = String(Math.round(100 - a * 10));
  const x = side * table(a, SHIFT_PERCENT) * spread;
  const tilt = -side * table(a, TILT_DEG) * spread;
  const scale = 1 - (1 - table(a, SCALE)) * spread;
  const emerge = 1 - (1 - spread) * Math.min(1, a * 2);
  const fade = a <= 1 ? 1 : Math.max(0, 1 - (a - 1) * 1.6);

  return {
    card: {
      transform: `translate3d(${x.toFixed(3)}%,0,0) rotateY(${tilt.toFixed(3)}deg) scale(${scale.toFixed(4)})`,
      opacity: (fade * emerge).toFixed(3),
      zIndex: z,
      visibility: a < 1.625 ? "visible" : "hidden",
    },
    veil: { opacity: table(a, VEIL).toFixed(3) },
    text: {
      opacity: Math.max(0, 1 - a * 2.4).toFixed(3),
      transform: `translate3d(0,${(Math.min(a * 2.4, 1) * 22).toFixed(2)}px,0)`,
    },
    content: { opacity: Math.max(0, 1 - a * 2).toFixed(3) },
    backdrop: { opacity: Math.min(1, a * 2).toFixed(3) },
    active,
  };
}
