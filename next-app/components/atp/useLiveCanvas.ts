'use client';

import { useEffect, type RefObject } from 'react';

export type Draw = (g: CanvasRenderingContext2D, w: number, h: number, seconds: number) => void;

/** Runs `draw` while the canvas is on screen. People who ask their device for less motion get one still picture. */
export function useLiveCanvas(ref: RefObject<HTMLCanvasElement | null>, draw: Draw, fps = 60) {
  useEffect(() => {
    const cv = ref.current, g = cv?.getContext('2d');
    if (!cv || !g) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, frame = 0, last = 0;
    const paint = (now: number) => { g.clearRect(0, 0, w, h); draw(g, w, h, still ? 6 : now / 1000); };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 1000 / fps - 4) return;
      last = now;
      if (w && h) paint(now);
    };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (w && h) paint(performance.now());
    });
    const view = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting && !still) frame = requestAnimationFrame(loop); });
    size.observe(cv); view.observe(cv);
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); };
  }, [ref, draw, fps]);
}
