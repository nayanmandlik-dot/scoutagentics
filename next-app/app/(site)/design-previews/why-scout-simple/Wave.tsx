'use client';

import { useEffect, useRef } from 'react';

const LINES = 26;
const ease = (a: number, b: number, v: number) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };

/** Fine lines that start tangled (no governance) and settle into one calm wave (governance). Decorative. */
function draw(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.clearRect(0, 0, w, h);
  const color = ctx.createLinearGradient(0, 0, w, 0);
  color.addColorStop(0, '#fbbf24'); color.addColorStop(0.3, '#f3c869'); color.addColorStop(0.55, '#5fd6ea'); color.addColorStop(1, '#38d5f5');
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.3;
  const step = Math.max(6, w / 180);
  for (let i = 0; i < LINES; i++) {
    const u = i / (LINES - 1) - 0.5, seed = i * 2.4;
    ctx.globalAlpha = 0.3 + 0.55 * (1 - Math.abs(u) * 1.6);
    ctx.beginPath();
    for (let x = -step; x <= w + step; x += step) {
      const p = x / w, calm = ease(0.12, 0.66, p);
      const wild = Math.sin(p * (7 + (i % 5) * 1.7) + seed + t * 0.35) * 0.24 + Math.sin(p * 13 - seed * 1.7 - t * 0.45) * 0.1;
      const smooth = u * (0.3 + 0.16 * Math.sin(p * 4.2 - t * 0.3)) + Math.sin(p * 6 - t * 0.5 + u * 0.7) * 0.14;
      ctx.lineTo(x, h * (0.5 + wild * (1 - calm) + smooth * calm));
    }
    ctx.stroke();
  }
}

export default function Wave() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, last = 0, t = 4, seen = false;
    const paint = () => draw(ctx, canvas.clientWidth, canvas.clientHeight, t);
    const tick = (now: number) => {
      t += Math.min(now - last, 50) / 1000; // no jump after a pause
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      canvas.toggleAttribute('data-running', seen && !still.matches);
      if (seen && !still.matches) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    });
    const view = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; update(); });
    size.observe(canvas); view.observe(canvas); still.addEventListener('change', update);
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); still.removeEventListener('change', update); };
  }, []);
  return <canvas ref={ref} className="ws-wave" aria-hidden="true" />;
}
