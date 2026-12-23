'use client';

import './living-map.css';
import { useEffect, useRef, useState } from 'react';
import { Badge, Buttons, Lead, Points } from './parts';

/** Names from the page's COBOL sample, with a place in the map (x, y, z from -1 to 1). */
const STARS = [
  { name: 'PAYROLL', at: [0, 0, 0.1], kind: 'Program', text: 'Four links found: one step, one program, and two pieces of data.', to: [1, 2, 3, 4] },
  { name: 'CALC-TAX', at: [-0.34, -0.62, 0.35], kind: 'Step', text: 'PAYROLL performs this step to work out the tax.', to: [0] },
  { name: 'TAXRTN', at: [0.42, -0.42, -0.25], kind: 'Program', text: 'PAYROLL calls this program.', to: [0] },
  { name: 'WS-EMP-REC', at: [-0.56, 0.3, -0.2], kind: 'Data', text: 'The employee record. It holds GROSS and TAX.', to: [0] },
  { name: 'WS-OUT', at: [0.6, 0.42, 0.3], kind: 'Data', text: 'PAYROLL moves TAX here.', to: [0] },
] as const;

/** 3. A slowly turning map of linked programs fills the screen. Choosing a name lights up its links. */
export default function LivingMap() {
  const [on, setOn] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const chosen = useRef(0);
  useEffect(() => { chosen.current = on; box.current?.dispatchEvent(new Event('redraw')); }, [on]);

  useEffect(() => {
    const el = box.current, cv = canvas.current, g = cv?.getContext('2d');
    if (!el || !cv || !g) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const labels = [...el.querySelectorAll<HTMLElement>('.r3-star')];
    // the unnamed programs around them: always the same pattern
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const dust = Array.from({ length: window.innerWidth < 700 ? 150 : 330 }, () => {
      const a = rnd() * Math.PI * 2, r = 0.25 + rnd() ** 0.7 * 0.95;
      return [Math.cos(a) * r, (rnd() - 0.5) * 1.7 * (1.15 - r * 0.5), Math.sin(a) * r];
    });
    const near = dust.flatMap((p, i) => dust.slice(i + 1).flatMap((q, j) => (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.2 ? [[i, i + 1 + j]] : [])));
    let w = 0, h = 0, frame = 0, seen = false, px = 0, py = 0, tx = 0, ty = 0;
    const draw = (now: number) => {
      const t = now / 1000;
      px += (tx - px) * 0.05; py += (ty - py) * 0.05;
      const turn = (still ? 0.25 : Math.sin(t * 0.13) * 0.55) + px * 0.5, tilt = 0.24 + py * 0.25;
      const [s, c, st, ct] = [Math.sin(turn), Math.cos(turn), Math.sin(tilt), Math.cos(tilt)];
      const rx = Math.min(w * 0.4, 720), ry = h * 0.5;
      const at = ([x, y, z]: readonly number[]) => {
        const X = x * c + z * s, Z = z * c - x * s, Y = y * ct - Z * st, d = y * st + Z * ct, f = 1.5 / (1.5 - d * 0.42);
        return [w / 2 + X * rx * f, h / 2 + Y * ry * f, f];
      };
      g.clearRect(0, 0, w, h);
      const P = dust.map(at);
      g.lineWidth = 1;
      for (const [i, j] of near) {
        g.strokeStyle = `rgba(86,190,214,${Math.max(0, (P[i][2] - 0.7) * 0.5)})`;
        g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.lineTo(P[j][0], P[j][1]); g.stroke();
      }
      for (const [i, [x, y, f]] of P.entries()) {
        g.fillStyle = i % 11 ? `rgba(139,233,251,${Math.min(0.75, (f - 0.6) * 1.15)})` : `rgba(251,198,90,${Math.min(0.9, (f - 0.6) * 1.1)})`;
        g.beginPath(); g.arc(x, y, 1.7 * f, 0, 7); g.fill();
      }
      const S = STARS.map((q) => at(q.at));
      for (let i = 1; i < S.length; i++) {
        const lit = chosen.current === 0 || chosen.current === i, [a, b] = [S[0], S[i]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - 34;
        g.strokeStyle = lit ? 'rgba(56,213,245,.95)' : 'rgba(56,213,245,.22)'; g.lineWidth = lit ? 2.2 : 1.2;
        g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(mx, my, b[0], b[1]); g.stroke();
        if (lit && !still) {
          const k = (t * 0.42 + i * 0.27) % 1, m = 1 - k;
          const x = m * m * a[0] + 2 * m * k * mx + k * k * b[0], y = m * m * a[1] + 2 * m * k * my + k * k * b[1];
          const glow = g.createRadialGradient(x, y, 0, x, y, 13); glow.addColorStop(0, 'rgba(226,250,255,1)'); glow.addColorStop(0.3, 'rgba(120,228,250,.7)'); glow.addColorStop(1, 'rgba(56,213,245,0)');
          g.fillStyle = glow; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill();
        }
      }
      labels.forEach((l, i) => { l.style.translate = `${S[i][0].toFixed(1)}px ${S[i][1].toFixed(1)}px`; });
    };
    const loop = (now: number) => { draw(now); frame = requestAnimationFrame(loop); };
    const run = () => { cancelAnimationFrame(frame); if (seen && !still && w) frame = requestAnimationFrame(loop); };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = el.clientWidth; h = el.clientHeight; cv.width = w * dpr; cv.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      el.dataset.ready = ''; draw(performance.now()); run();
    });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    const lean = (e: PointerEvent) => { if (e.pointerType === 'mouse') { const r = el.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; } };
    const redraw = () => { if (still && w) draw(0); };
    size.observe(el); view.observe(el); el.addEventListener('pointermove', lean); el.addEventListener('redraw', redraw);
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); el.removeEventListener('pointermove', lean); el.removeEventListener('redraw', redraw); };
  }, []);

  return (
    <section className="rv r3" aria-label="Version 3: Living map">
      <div className="r3-map" ref={box}>
        <canvas ref={canvas} aria-hidden="true" />
        <div role="group" aria-label="Parts of the PAYROLL program">
          {STARS.map((s, i) => <button key={s.name} type="button" className="r3-star rv-mono" aria-pressed={i === on} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}><i aria-hidden="true" /><span>{s.name}</span></button>)}
        </div>
      </div>
      <p className="sc-wrap r3-info" aria-live="polite"><b className="rv-mono">{STARS[on].name}</b><span>{STARS[on].kind}</span>{STARS[on].text}</p>
      <div className="sc-wrap r3-copy">
        <div><Badge /><h2>Understand your mainframe applications <span>Modernize with confidence.</span></h2></div>
        <div><Lead /><Buttons /></div>
        <Points />
      </div>
    </section>
  );
}
