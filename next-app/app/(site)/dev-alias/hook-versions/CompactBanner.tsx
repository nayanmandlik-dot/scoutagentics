'use client';

import './compact-banner.css';
import { useEffect, useRef } from 'react';
import DemoButton from '../../../../components/ds/DemoButton';
import Icon from '../../../../components/ds/Icon';
import { Lead } from './parts';

const REACH = 150; // two dots closer than this are joined by a line

/** 7. The banner of the blog articles, for the homepage: a low blue panel, slowly drifting dots and lines, one title, one white button. */
export default function CompactBanner() {
  const box = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current;
    const canvas = sheet.current;
    const ctx = canvas?.getContext('2d');
    if (!el || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    type Dot = { x: number; y: number; vx: number; vy: number; r: number };
    let dots: Dot[] = [];
    let w = 0, h = 0, frame = 0, last = 0, time = 0;
    let mouse: { x: number; y: number } | null = null;

    const line = (ax: number, ay: number, bx: number, by: number, reach: number, light: number) => {
      const far = Math.hypot(ax - bx, ay - by);
      if (far > reach) return;
      ctx.strokeStyle = `rgba(92, 214, 242, ${light * (1 - far / reach)})`;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    };
    const show = () => {
      ctx.clearRect(0, 0, w, h); ctx.lineWidth = 1.2;
      dots.forEach((a, i) => { for (let j = i + 1; j < dots.length; j++) line(a.x, a.y, dots[j].x, dots[j].y, REACH, 0.5); if (mouse) line(a.x, a.y, mouse.x, mouse.y, 190, 0.95); });
      dots.forEach((d, i) => {
        ctx.fillStyle = 'rgba(150, 236, 252, .85)'; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.29); ctx.fill();
        if (i % 11) return;
        // every eleventh dot carries the target of Scout's logo
        ctx.strokeStyle = 'rgba(139, 233, 251, .7)';
        const turn = time * 0.5 + i;
        for (const from of [turn, turn + Math.PI]) { ctx.beginPath(); ctx.arc(d.x, d.y, 15, from, from + 1.9); ctx.stroke(); }
        ctx.beginPath(); ctx.arc(d.x, d.y, 9, 0, 6.29);
        for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ctx.moveTo(d.x + x * 6, d.y + y * 6); ctx.lineTo(d.x + x * 21, d.y + y * 21); }
        ctx.stroke();
      });
    };
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const [ow, oh] = [w, h];
      w = el.clientWidth; h = el.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(74, Math.max(26, (w * h) / 6200)));
      if (ow && dots.length === count) dots.forEach((d) => { d.x *= w / ow; d.y *= h / oh; });
      // spread evenly: each dot takes the emptiest of a few random places
      else {
        dots = [];
        while (dots.length < count) {
          const tries = Array.from({ length: 8 }, () => ({ x: Math.random() * w, y: Math.random() * h }));
          const room = (p: { x: number; y: number }) => Math.min(...dots.map((d) => Math.hypot(d.x - p.x, d.y - p.y)), 1e4);
          const spot = tries.reduce((a, b) => (room(b) > room(a) ? b : a));
          const way = Math.random() * 6.29;
          dots.push({ ...spot, vx: Math.cos(way) * 11, vy: Math.sin(way) * 11, r: 1.2 + Math.random() * 1.6 });
        }
      }
      show();
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now; time += dt;
      for (const d of dots) {
        d.x += d.vx * dt; d.y += d.vy * dt;
        if (d.x < 0 || d.x > w) d.vx = Math.abs(d.vx) * (d.x < 0 ? 1 : -1);
        if (d.y < 0 || d.y > h) d.vy = Math.abs(d.vy) * (d.y < 0 ? 1 : -1);
      }
      show(); frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; const b = el.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const leave = () => { mouse = null; };
    const fit = new ResizeObserver(size);
    fit.observe(el);
    const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting && !still) { last = performance.now(); frame = requestAnimationFrame(tick); } });
    seen.observe(el);
    if (!still) { el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave); }
    return () => { cancelAnimationFrame(frame); fit.disconnect(); seen.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);
  return (
    <section className="pv k7" aria-label="Version 7: Compact banner">
      <div className="sc-wrap">
        <div className="k7-panel" ref={box}>
          <canvas ref={sheet} aria-hidden="true" />
          <h2>Take Control of Your AI</h2>
          <Lead />
          <DemoButton className="sc-btn sc-btn-light k7-go">Schedule a Demo<Icon name="arrow" /></DemoButton>
        </div>
      </div>
    </section>
  );
}
