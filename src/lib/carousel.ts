export type Mode = "full" | "fade";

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

const shadow = (k: number) => `0 40px 80px -30px rgb(0 0 0 / calc(var(--proj-shadow) * ${k.toFixed(3)}))`;

export type Frame = {
  card: { transform: string; opacity: string; zIndex: string; boxShadow: string };
  veil: { opacity: string };
  image: { transform: string };
  details: { transform: string };
  text: { opacity: string; transform: string };
  active: boolean;
};

export function frame(off: number, mode: Mode): Frame {
  const a = Math.abs(off);
  const active = a < 0.5;
  const z = String(Math.round(100 - a * 10));

  if (mode === "fade") {
    const o = Math.max(0, 1 - a);
    return {
      card: { transform: "none", opacity: o.toFixed(3), zIndex: z, boxShadow: shadow(o) },
      veil: { opacity: "0" },
      image: { transform: "scale(1.18)" },
      details: { transform: "none" },
      text: { opacity: o.toFixed(3), transform: "none" },
      active,
    };
  }

  const x = Math.sign(off) * table(a, [0, 66, 122]);
  const scale = table(a, [1, 0.84, 0.7]);
  return {
    card: {
      transform: `translate3d(${x.toFixed(3)}%,0,0) scale(${scale.toFixed(4)})`,
      opacity: (a <= 1 ? 1 : Math.max(0, 1 - (a - 1) * 1.6)).toFixed(3),
      zIndex: z,
      boxShadow: shadow(Math.max(0, 1 - a)),
    },
    veil: { opacity: table(a, [0, 0.62, 1]).toFixed(3) },
    image: { transform: `translate3d(${(off * -14).toFixed(3)}%,0,0) scale(1.18)` },
    details: { transform: `translate3d(${(off * -38).toFixed(3)}%,0,0)` },
    text: {
      opacity: Math.max(0, 1 - a * 2.4).toFixed(3),
      transform: `translate3d(0,${(Math.min(a * 2.4, 1) * 22).toFixed(2)}px,0)`,
    },
    active,
  };
}
