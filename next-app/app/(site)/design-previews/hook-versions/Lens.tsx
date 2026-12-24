'use client';

import './lens.css';
import { useEffect, useRef } from 'react';
import { Demo, Lead } from './parts';

const STEP = 38;
/** The same "random" numbers on every visit. */
const noise = (a: number, b: number) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, lx: number, ly: number, r: number, time: number) {
  ctx.clearRect(0, 0, w, h);
  // the lens itself: glow, ring, turning dashes and the four marks of the Scout crosshair
  const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, r);
  glow.addColorStop(0, 'rgba(56, 213, 245, .26)'); glow.addColorStop(0.8, 'rgba(56, 213, 245, .1)'); glow.addColorStop(1, 'rgba(56, 213, 245, .04)');
  ctx.fillStyle = glow; ctx.strokeStyle = 'rgba(140, 238, 255, .85)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(lx, ly, r, 0, 6.29); ctx.fill(); ctx.stroke();
  ctx.setLineDash([2, 10]); ctx.lineDashOffset = time * 14; ctx.beginPath(); ctx.arc(lx, ly, r * 0.92, 0, 6.29); ctx.stroke(); ctx.setLineDash([]);
  for (const [ux, uy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ctx.beginPath(); ctx.moveTo(lx + ux * r, ly + uy * r); ctx.lineTo(lx + ux * r * 0.83, ly + uy * r * 0.83); ctx.stroke(); }
  const cols = Math.ceil(w / STEP) + 1;
  const rows = Math.ceil(h / STEP) + 1;
  const at: { x: number; y: number; k: number }[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const gx = i * STEP;
    const gy = j * STEP;
    const t = Math.min(1, Math.max(0, (r * 1.02 - Math.hypot(gx - lx, gy - ly)) / (r * 0.3)));
    const k = t * t * (3 - 2 * t);
    const turn = noise(i, j) * 6.28 + time * (0.25 + noise(j, i) * 0.5);
    const far = (1 - k) * (10 + noise(i + 9, j) * 24);
    at.push({ x: gx + Math.cos(turn) * far, y: gy + Math.sin(turn * 1.2) * far, k });
  }
  ctx.lineWidth = 1;
  at.forEach((p, n) => {
    if (p.k < 0.5) return;
    for (const q of [(n + 1) % cols ? at[n + 1] : undefined, at[n + cols]]) {
      if (!q || q.k < 0.5) continue;
      ctx.strokeStyle = `rgba(94, 222, 246, ${(Math.min(p.k, q.k) - 0.5) * 0.7})`;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
    }
  });
  for (const p of at) {
    ctx.fillStyle = p.k > 0.5 ? `rgba(150, 242, 255, ${0.4 + p.k * 0.6})` : `rgba(196, 190, 168, ${0.52 - p.k * 0.1})`;
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.9 + p.k * 1.4, 0, 6.29); ctx.fill();
  }
}

/** 5. The crosshair of the present banner comes alive: loose dots fall into order wherever the lens looks. The mouse moves it. */
export default function Lens() {
  const box = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current;
    const canvas = sheet.current;
    const ctx = canvas?.getContext('2d');
    if (!el || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, r = 0, x = 0, y = 0, frame = 0, time = 0, last = 0;
    let held: { x: number; y: number } | null = null;
    const paint = () => draw(ctx, w, h, x, y, r, time);
    const wish = () => held ?? { x: w * (0.5 + 0.37 * Math.cos(time * 0.32)), y: h * (0.5 + 0.2 * Math.sin(time * 0.64)) };
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = el.clientWidth; h = el.clientHeight; r = w < 700 ? 130 : 210;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ({ x, y } = wish()); paint();
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now; time += dt;
      const to = wish(); const pull = 1 - Math.exp(-dt * 5);
      x += (to.x - x) * pull; y += (to.y - y) * pull;
      paint(); frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; const b = el.getBoundingClientRect(); held = { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const leave = () => { held = null; };
    const fit = new ResizeObserver(size);
    fit.observe(el);
    const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting && !still) { last = performance.now(); frame = requestAnimationFrame(tick); } });
    seen.observe(el);
    if (!still) { el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave); }
    return () => { cancelAnimationFrame(frame); fit.disconnect(); seen.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);
  return (
    <section className="pv k5" ref={box} aria-label="Version 5: The Scout lens">
      <canvas ref={sheet} aria-hidden="true" />
      <div className="sc-wrap pv-mid"><h2>Take Control of Your AI</h2><Lead /><Demo /></div>
    </section>
  );
}
