'use client';

import './one-move.css';
import { useEffect, useRef } from 'react';
import { Head, MOVES, num } from './parts';
import { useMoves } from './useMoves';

const N = 720;
type P = [number, number];
let seed = 5;
/** Even random numbers that are the same on every visit (mulberry32). */
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const along = (pts: P[], t: number): P => {
  const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), all = len.reduce((a, b) => a + b, 0);
  let d = t * all, i = 0;
  while (i < len.length - 1 && d > len[i]) d -= len[i++];
  const k = Math.min(1, d / len[i]);
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
};
const ZONES: P[] = [[-0.42, -0.3], [0.4, -0.12], [-0.05, 0.46]];
const ROUTE: P[] = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return [-0.86 + t * 1.72, 0.62 - t * 1.24 + Math.sin(t * Math.PI * 2) * 0.3]; });
const STOPS = [0.04, 0.35, 0.66, 0.97].map((t) => along(ROUTE, t));
const half: P[] = [[0, -0.84], [0.24, -0.7], [0.62, -0.62], [0.62, 0.02], [0.52, 0.38], [0.28, 0.66], [0, 0.84]];
const SHIELD: P[] = [...half, ...half.slice(0, -1).reverse().map(([x, y]): P => [-x, y])];
const TICK: P[] = [[-0.28, 0.02], [-0.07, 0.25], [0.31, -0.24]];
/** Where each dot goes in the four pictures, from -1 to 1. */
const PLACES: P[][] = [
  Array.from({ length: N }, (_, i): P => { const a = rnd() * 6.283; if (i % 5 === 0) { const z = ZONES[(i / 5) % 3], r = 0.15 * Math.sqrt(rnd()); return [z[0] + Math.cos(a) * r, z[1] + Math.sin(a) * r]; } const r = 0.94 * Math.sqrt(rnd()); return [Math.cos(a) * r, Math.sin(a) * r]; }),
  Array.from({ length: N }, (_, i): P => { if (i % 7 === 0) { const s = STOPS[(i / 7) % 4], a = rnd() * 6.283, r = 0.1 * Math.sqrt(rnd()); return [s[0] + Math.cos(a) * r, s[1] + Math.sin(a) * r]; } const [x, y] = along(ROUTE, rnd()), o = ((i % 5) - 2) * 0.034; return [x + o * 0.6, y + o]; }),
  Array.from({ length: N }, (_, i): P => { const j = (rnd() - 0.5) * 0.035; if (i % 10 < 6) { const [x, y] = along(SHIELD, rnd()), k = i % 2 ? 1 : 0.88; return [x * k + j, y * k + j]; } const [x, y] = along(TICK, rnd()); return [x + (rnd() - 0.5) * 0.07, y + (rnd() - 0.5) * 0.07]; }),
  Array.from({ length: N }, (_, i): P => { const r = 0.96 * Math.sqrt((i + 0.5) / N), a = i * 2.39996; return [Math.cos(a) * r, Math.sin(a) * r]; }),
];
const BRIGHT = [(i: number) => i % 5 === 0, (i: number) => i % 7 === 0, (i: number) => i % 10 >= 6, (i: number) => i < 70];

/** 2. One picture made of dots. It rearranges for every move: search, route, shield, growth. */
export default function OneMove() {
  const { box, on, auto, pick } = useMoves(5);
  const canvas = useRef<HTMLCanvasElement>(null);
  const want = useRef(0);
  useEffect(() => { want.current = on; canvas.current?.dispatchEvent(new Event('move')); }, [on]);
  useEffect(() => {
    const cv = canvas.current, g = cv?.getContext('2d');
    if (!cv || !g) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const now: P[] = PLACES[0].map((p) => [...p] as P), glow = new Float32Array(N), show = [1, 0, 0, 0];
    let w = 0, h = 0, frame = 0, seen = false;
    const draw = (ms: number) => {
      const t = ms / 1000, to = want.current, R = Math.min(w, h) * 0.46, cx = w / 2, cy = h / 2;
      for (let k = 0; k < 4; k++) show[k] += ((k === to ? 1 : 0) - show[k]) * (still ? 1 : 0.05);
      g.clearRect(0, 0, w, h);
      if (show[0] > 0.02) { // a slow look around
        g.save(); g.translate(cx, cy); g.rotate(t * 0.7);
        const f = g.createConicGradient(0, 0, 0); f.addColorStop(0, 'rgba(56,213,245,0)'); f.addColorStop(0.8, 'rgba(56,213,245,0)'); f.addColorStop(1, `rgba(56,213,245,${0.24 * show[0]})`);
        g.fillStyle = f; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.restore();
      }
      const wave = (t * 0.32) % 1.3;
      for (let i = 0; i < N; i++) {
        const p = PLACES[to][i], q = now[i], pace = still ? 1 : 0.035 + (i % 9) * 0.006;
        q[0] += (p[0] - q[0]) * pace; q[1] += (p[1] - q[1]) * pace;
        let lit = BRIGHT[to](i) ? 1 : 0;
        if (to === 3) lit = Math.max(lit, 1 - Math.abs(Math.hypot(q[0], q[1]) - wave) * 7);
        glow[i] += (lit - glow[i]) * (still ? 1 : 0.07);
        const sway = still ? 0 : 0.012, x = cx + (q[0] + Math.sin(t * 0.8 + i) * sway) * R, y = cy + (q[1] + Math.cos(t * 0.7 + i * 1.7) * sway) * R, b = glow[i], r = (1.5 + b * 1.5) * Math.max(0.75, R / 250);
        if (b > 0.5) { g.fillStyle = `rgba(56,213,245,${(b * 0.16).toFixed(3)})`; g.beginPath(); g.arc(x, y, r * 3.4, 0, 7); g.fill(); }
        g.fillStyle = `rgba(${Math.round(92 + b * 118)},${Math.round(176 + b * 70)},${Math.round(204 + b * 48)},${(0.62 + b * 0.38).toFixed(2)})`;
        g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      }
    };
    const loop = (ms: number) => { draw(ms); frame = requestAnimationFrame(loop); };
    const run = () => { cancelAnimationFrame(frame); if (seen && !still && w) frame = requestAnimationFrame(loop); };
    const size = new ResizeObserver(() => { const d = Math.min(2, window.devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); draw(performance.now()); run(); });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    const move = () => { if (still && w) draw(0); };
    size.observe(cv); view.observe(cv); cv.addEventListener('move', move);
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); cv.removeEventListener('move', move); };
  }, []);
  return (
    <section className="pv p2" aria-label="Version 2: One move at a time">
      <div className="sc-wrap p2-grid" ref={box} data-auto={auto || undefined}>
        <Head />
        <div className="p2-side">
          <ol className="p2-list">
            {MOVES.map((m, i) => (
              <li key={m.title} data-on={i === on || undefined}>
                <h3><button type="button" aria-expanded={i === on} onClick={() => pick(i)}><span className="pv-num">{num(i)}</span>{m.title}</button></h3>
                <div className="p2-more"><p>{m.text}</p></div>
                <i aria-hidden="true"><i /></i>
              </li>
            ))}
          </ol>
        </div>
        <canvas ref={canvas} className="p2-art" aria-hidden="true" />
      </div>
    </section>
  );
}
