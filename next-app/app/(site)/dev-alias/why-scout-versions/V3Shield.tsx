'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Icon from '../../../../components/ds/Icon';
import { Kicker, Lead, More, useIntro, vars } from './shared';

const WIDTHS = [13, 13, 13, 13, 13, 13, 13, 13, 11, 11, 9, 7, 5, 3, 1]; // tiles per row, centred on 13 columns
const CHECK = new Set(['3,5', '4,6', '5,7', '6,6', '7,5', '8,4', '9,3', '3,6', '4,7', '5,8', '6,7', '7,6', '8,5', '9,4']);
const noise = (n: number) => { const x = Math.sin(n * 91.7 + 4.1) * 43758.5453; return x - Math.floor(x); };
const TILES = WIDTHS.flatMap((n, y) => Array.from({ length: n }, (_, i) => ({ x: (13 - n) / 2 + i, y }))).map((t, i) => ({
  ...t, check: CHECK.has(`${t.x},${t.y}`), wait: Math.round(Math.hypot(t.x - 6, t.y - 6) * 48),
  dx: Math.round((noise(i) * 392 - 22 - t.x * 29) * 0.75), dy: Math.round((noise(i + 200) * 420 - 8 - t.y * 29) * 0.75), // stays inside the drawing, clear of the text
  r: Math.round((noise(i + 400) - 0.5) * 200), o: (0.35 + noise(i + 600) * 0.6).toFixed(2),
}));

/** Version 3. Loose tiles come together as a shield. Governed tiles move aside for the pointer and return to their place. */
export default function V3Shield() {
  const [governed, setGoverned] = useState(true);
  const art = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const frame = useRef(0);
  const timer = useRef(0);
  useIntro(art, () => { setGoverned(false); timer.current = window.setTimeout(() => setGoverned(true), 1900); });
  useEffect(() => () => { cancelAnimationFrame(frame.current); window.clearTimeout(timer.current); }, []);

  const push = (e: PointerEvent | null) => {
    const el = svg.current;
    if (!el || !governed) return;
    const box = el.getBoundingClientRect();
    const px = e ? ((e.clientX - box.left) / box.width) * 373 : -999, py = e ? ((e.clientY - box.top) / box.height) * 431 : -999;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.querySelectorAll('g').forEach((g, i) => {
        const vx = TILES[i].x * 29 + 12.5 - px, vy = TILES[i].y * 29 + 12.5 - py, d = Math.hypot(vx, vy) || 1, f = Math.max(0, 1 - d / 95) * 24;
        g.style.translate = f ? `${((vx / d) * f).toFixed(1)}px ${((vy / d) * f).toFixed(1)}px` : '';
      });
    });
  };

  return (
    <section className="sc-sec nv v3" data-governed={governed}>
      <div className="sc-wrap">
        <div className="v3-top"><Kicker /><Lead /></div>
        <div className="v3-grid">
          <h2>
            <span className="v3-a">AI without governance <em className="nv-risk">creates risk.</em></span>{' '}
            <span className="v3-b">AI with governance <em className="nv-trust">creates trust.</em></span>
          </h2>
          <ul className="v3-list v3-list-a">{['Data exposure', 'Unexplained decisions', 'Ignored policies'].map((t) => <li key={t}><Icon name="alert" />{t}</li>)}</ul>
          <div className="v3-art" ref={art} onPointerMove={push} onPointerLeave={() => push(null)}>
            <svg ref={svg} viewBox="0 0 373 431" role="img" aria-label={governed ? 'Tiles joined into a shield' : 'The same tiles, scattered'}>
              {TILES.map((t) => (
                <g key={`${t.x},${t.y}`}>
                  <rect x={t.x * 29} y={t.y * 29} width="25" height="25" rx="7" data-check={t.check || undefined} style={vars({ '--dx': `${t.dx}px`, '--dy': `${t.dy}px`, '--r': `${t.r}deg`, '--o': t.o, '--wait': `${t.wait}ms` })} />
                </g>
              ))}
            </svg>
          </div>
          <ul className="v3-list v3-list-b">{['Enterprise-grade security', 'Explainable AI', 'Policy enforcement'].map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
        </div>
        <div className="v3-end">
          <button type="button" className="sc-btn sc-btn-quiet" onClick={() => { window.clearTimeout(timer.current); push(null); setGoverned(!governed); }}>{governed ? 'Take governance away' : 'Bring governance back'}</button>
          <More />
        </div>
      </div>
    </section>
  );
}
