// Identidade generativa: um seed (texto) gera marca, harmonia e parâmetros do campo.
export const HARMONY = ["#7a3fee", "#4a7cff", "#00c2b3", "#b7f15a", "#ffd84d"] as const;

export function hash(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedCode(str: string): string {
  return hash(str).toString(16).toUpperCase().padStart(8, "0");
}

export interface Params { strokes: number; squash: number; twist: number; start: number; span: number; density: number; curve: number; rhythm: number; }

export function params(seedText: string): Params {
  const r = rng(hash(seedText));
  return {
    strokes: 22 + Math.floor(r() * 18),
    squash: 0.28 + r() * 0.32,
    twist: 0.6 + r() * 1.6,
    start: Math.floor(r() * HARMONY.length),
    span: 3 + Math.floor(r() * 2),
    density: 0.55 + r() * 0.45,
    curve: 0.6 + r() * 1.2,
    rhythm: 0.12 + r() * 0.3,
  };
}

function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

/** Cor na harmonia percorrendo `span` paradas a partir de `start`, t em [0,1]. */
export function harmonyAt(p: Pick<Params, "start" | "span">, t: number) {
  const stops = Array.from({ length: p.span }, (_, i) => HARMONY[(p.start + i) % HARMONY.length]);
  const x = Math.min(0.9999, Math.max(0, t)) * (stops.length - 1);
  const i = Math.floor(x);
  return mix(stops[i], stops[Math.min(i + 1, stops.length - 1)], x - i);
}

/** Marca paramétrica: elipses giradas em volta do centro, cor percorrendo a harmonia. */
export function markSVG(seedText: string, size = 48, label?: string): string {
  const p = params(seedText);
  const c = 50;
  const parts: string[] = [];
  for (let i = 0; i < p.strokes; i++) {
    const t = i / (p.strokes - 1);
    const rot = (i * p.twist * 360) / p.strokes;
    const rx = 18 + 26 * t;
    const ry = rx * p.squash + 4;
    const off = 8 * (1 - t);
    parts.push(`<ellipse cx="${c + off}" cy="${c}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${rot.toFixed(1)} ${c} ${c})" stroke="${harmonyAt(p, t)}" stroke-opacity="${(0.35 + 0.65 * t).toFixed(2)}"/>`);
  }
  const a11y = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  return `<svg class="gen-mark" ${a11y} width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" stroke-width="0.9">${parts.join("")}</svg>`;
}
