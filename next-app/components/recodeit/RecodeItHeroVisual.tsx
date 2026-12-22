'use client';

import { useEffect, useRef } from 'react';
import { RECODEIT_HERO_SVG } from './heroVisualSvg';

/* Parts of the drawing, as % of the visual. */
const PARTS = [
  { k: 'src', x: 0.9, y: 10, w: 36.8, h: 80.2, t: 'Your COBOL source' },
  { k: 'mask', x: 40.9, y: 67.9, w: 19.7, h: 6.2, t: 'Data masked first' },
  { k: 'core', x: 43.5, y: 37.1, w: 14.6, h: 25.9, t: 'RecodeIT analysis' },
  { k: 'rev', x: 40.9, y: 75.8, w: 19.7, h: 6.2, t: 'Human review' },
  { k: 'c0', x: 62.8, y: 2.2, w: 36.5, h: 19.4, t: 'Dependency map' },
  { k: 'c1', x: 62.8, y: 26.8, w: 36.5, h: 19.4, t: 'Auto documentation' },
  { k: 'c2', x: 62.8, y: 51.4, w: 36.5, h: 19.4, t: 'Upgrade or convert' },
  { k: 'c3', x: 62.8, y: 75.9, w: 36.5, h: 19.4, t: 'Performance insights' },
] as const;

const STEP_MS = 4200;

export default function RecodeItHeroVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const vizRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const viz = vizRef.current;
    const ring = ringRef.current;
    if (!stage || !viz || !ring) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) viz.querySelectorAll('animateMotion').forEach((a) => a.remove());

    const uses = Array.from(viz.querySelectorAll<SVGUseElement>('.hlp use'));
    const hots = Array.from(viz.querySelectorAll<HTMLButtonElement>('.rch-hot'));
    let cur = 0;
    let hover = false;
    let pinned = false;
    let t0 = performance.now();
    let raf = 0;

    const set = (i: number) => {
      cur = i;
      const p = PARTS[i];
      viz.dataset.on = p.k;
      Object.assign(ring.style, { left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%` });
      uses.forEach((u) => {
        const h = u.dataset.h;
        u.style.opacity = h === p.k || p.k === 'core' ? '1' : '0';
      });
      t0 = performance.now();
    };

    const offs: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, ev: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(ev, fn as EventListener);
      offs.push(() => el.removeEventListener(ev, fn as EventListener));
    };

    hots.forEach((b, i) => {
      on(b, 'mouseenter', () => { hover = true; set(i); });
      on(b, 'mouseleave', () => { hover = false; });
      on(b, 'focus', () => set(i));
      on(b, 'click', () => { pinned = true; set(i); });
    });
    // Leaving the visual resumes the tour after a click pinned it.
    on(stage, 'mouseleave', () => { pinned = false; hover = false; t0 = performance.now(); });

    const tick = (now: number) => {
      if (!pinned && !hover && !reduce && now - t0 >= STEP_MS) set((cur + 1) % PARTS.length);
      raf = requestAnimationFrame(tick);
    };
    set(0);
    raf = requestAnimationFrame(tick);

    // Subtle tilt that follows the pointer.
    if (!reduce && window.matchMedia('(pointer: fine)').matches) {
      on(stage, 'mousemove', (e) => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        viz.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
      });
      on(stage, 'mouseleave', () => { viz.style.transform = ''; });
    }

    return () => {
      cancelAnimationFrame(raf);
      offs.forEach((off) => off());
    };
  }, []);

  return (
    <div className="rch-stage" ref={stageRef}>
      <svg className="rch-cross" viewBox="0 0 400 400" aria-hidden="true">
        <circle className="s1" cx="200" cy="200" r="190" strokeDasharray="2 9" />
        <circle cx="200" cy="200" r="140" />
        <circle className="s2" cx="200" cy="200" r="96" strokeDasharray="40 8" />
        <path d="M200 0v70M200 330v70M0 200h70M330 200h70" stroke="currentColor" />
      </svg>
      <div className="rch-viz" ref={vizRef}>
        <div className="rx" dangerouslySetInnerHTML={{ __html: RECODEIT_HERO_SVG }} />
        <div className="rch-ring" ref={ringRef} />
        {PARTS.map((p) => (
          <button
            key={p.k}
            type="button"
            className="rch-hot"
            aria-label={p.t}
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%` }}
          />
        ))}
      </div>
    </div>
  );
}
