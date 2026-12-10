import { markSVG, params, harmonyAt } from "../lib/gen";

const KEY = "dyna-canal";
const valid = ["negocio", "ideia", "empresa", "recrutador"];
const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ── campo de pontos ───────────────────────────────────────────
function makeField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  let p = params("dynasolutions:negocio");
  let alpha = 1;
  let phase = 0;
  let raf = 0;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const draw = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);
    const rows = Math.round(26 * p.density);
    const step = 9;
    for (let r = 0; r < rows; r++) {
      const rt = r / (rows - 1);
      const base = h * (0.2 + 0.7 * rt);
      for (let x = 0; x <= w; x += step) {
        const xt = x / w;
        const y = base + Math.sin(xt * Math.PI * 2 * p.curve + phase + r * p.rhythm) * h * 0.12 * (0.4 + xt);
        const size = 0.9 + 1.6 * xt * (1 - Math.abs(rt - 0.5));
        ctx.globalAlpha = alpha * (0.3 + 0.7 * xt) * (0.5 + 0.5 * (1 - Math.abs(rt - 0.5) * 2));
        ctx.fillStyle = harmonyAt(p, (xt + rt * 0.3) % 1);
        ctx.fillRect(x, y, size, size);
      }
    }
    ctx.globalAlpha = 1;
  };
  const loop = () => { phase += 0.006; draw(); raf = requestAnimationFrame(loop); };
  resize(); draw();
  window.addEventListener("resize", () => { resize(); draw(); });
  if (!reduce) {
    new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) loop(); }).observe(canvas);
  }
  return {
    set(seed: string, animate: boolean) {
      const next = params(seed);
      if (reduce || !animate) { p = next; draw(); return; }
      const t0 = performance.now();
      const fade = (t: number) => {
        const k = Math.min(1, (t - t0) / 400);
        const ease = 1 - Math.pow(1 - k, 3);
        if (k < 0.5) alpha = 1 - ease * 2; else { p = next; alpha = (ease - 0.5) * 2; }
        draw();
        if (k < 1) requestAnimationFrame(fade); else alpha = 1;
      };
      requestAnimationFrame(fade);
    },
  };
}
const fields = [...document.querySelectorAll<HTMLCanvasElement>("[data-field]")].map(makeField);

// ── canal ─────────────────────────────────────────────────────
function apply(canal: string, animate: boolean) {
  if (!valid.includes(canal)) return;
  root.dataset.canal = canal;
  try { localStorage.setItem(KEY, canal); } catch {}
  document.querySelectorAll<HTMLElement>("[data-set-canal]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setCanal === canal)));
  const seed = `dynasolutions:${canal}`;
  document.querySelectorAll<HTMLElement>("[data-brand-mark] [data-gen-mark], [data-canal-mark]").forEach((el) => {
    const size = parseInt(el.style.width) || 40;
    el.innerHTML = markSVG(seed, size);
    el.dataset.genMark = seed;
  });
  fields.forEach((f) => f.set(seed, animate));
}
apply(root.dataset.canal ?? "negocio", false);
document.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-set-canal]");
  if (btn?.dataset.setCanal) apply(btn.dataset.setCanal, true);
});

// ── menu no celular ───────────────────────────────────────────
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");
if (toggle && nav) {
  const set = (open: boolean) => { toggle.setAttribute("aria-expanded", String(open)); nav.dataset.open = String(open); };
  toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}
