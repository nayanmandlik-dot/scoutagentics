'use client';

import { useEffect, useRef } from 'react';
import * as drawings from './drawings';
import { scout } from './scout-network';

const ART = { dial: drawings.dial, dots: drawings.dots, lines: drawings.lines, scout };

/** Decorative drawing behind or beside the words. Runs only on screen; reduced motion gets the finished picture, still. */
export default function Art({ kind }: { kind: keyof typeof ART }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext('2d'), area = canvas?.parentElement;
    if (!canvas || !ctx || !area) return;
    const draw = ART[kind](), calm = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, last = 0, t = 0, seen = false, at: drawings.Scene['at'] = null;
    const paint = (time: number) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      draw({ ctx, w, h, t: time, at });
    };
    const still = () => { at = null; for (let i = 0; i < 90; i++) paint(8); };
    const tick = (now: number) => {
      t += Math.min(now - last, 50) / 1000; // no jump after a pause
      last = now;
      paint(t);
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      const run = seen && !calm.matches;
      canvas.toggleAttribute('data-running', run);
      if (run) { last = performance.now(); frame = requestAnimationFrame(tick); } else if (calm.matches) still();
    };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (calm.matches) still(); else paint(t);
    });
    const view = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; update(); }, { threshold: 0.15 });
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const box = canvas.getBoundingClientRect();
      at = { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const leave = () => { at = null; };
    size.observe(canvas); view.observe(canvas); calm.addEventListener('change', update);
    area.addEventListener('pointermove', move); area.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); calm.removeEventListener('change', update);
      area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave);
    };
  }, [kind]);
  return <canvas ref={ref} aria-hidden="true" />;
}
