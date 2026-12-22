'use client';

import { useState } from 'react';
import PlayInView from '../../../../components/eis/PlayInView';
import { Heading, Lead, More, STEPS, noise, vars } from './content';

type Dot = { x: number; y: number; o?: number; hollow?: boolean };
const all = (f: (i: number) => Dot) => Array.from({ length: 24 }, (_, i) => f(i));
const ring = (i: number, n: number, cx: number, cy: number, r: number) => { const a = (i / n) * Math.PI * 2; return { x: Math.round(cx + Math.cos(a) * r), y: Math.round(cy + Math.sin(a) * r) }; };
const HUBS = [[95, 110], [265, 130], [170, 285]];
const ROWS = [8, 6, 5, 3, 2];

/** The same 24 events. On the governed side they take a new shape at each step; on the other they never do. */
const GOVERNED: Dot[][] = [
  all((i) => ({ x: 42 + (i % 6) * 55, y: 110 + Math.floor(i / 6) * 62 })),
  all((i) => ring(i % 8, 8, HUBS[Math.floor(i / 8)][0], HUBS[Math.floor(i / 8)][1], 44)),
  all((i) => (i < 8 ? ring(i, 8, 100, 200, 44) : { x: 30 + ((i - 8) % 8) * 40, y: i < 16 ? 40 : 360, o: 0.22 })),
  all((i) => ({ x: 24 + i * 13, y: Math.round(320 - (i / 23) ** 2.2 * 230 + (i < 15 ? (noise(i) - 0.5) * 26 : 0)), hollow: i >= 15 })),
  all((i) => { let row = 0, k = i; while (k >= ROWS[row]) k -= ROWS[row++]; return { x: 40 + k * 32, y: 90 + row * 58, o: 1 - row * 0.17 }; }),
];
const LOOSE = all((i) => ({ x: 24 + noise(i + 5) * 292, y: 34 + noise(i + 70) * 330 }));

function Events({ dots, loose }: { dots: Dot[]; loose?: boolean }) {
  return <>{dots.map((d, i) => (
    <g key={i} className="wo-dot" style={{ transform: `translate(${d.x}px, ${d.y}px)`, opacity: d.o ?? 1 }}>
      <rect className={loose ? 'wo-loose' : undefined} x="-7" y="-7" width="14" height="14" rx="4" data-hollow={d.hollow || undefined} style={vars({ '--dx': `${(noise(i + 11) - 0.5) * 26}px`, '--dy': `${(noise(i + 21) - 0.5) * 26}px`, '--t': `${2.6 + noise(i) * 3}s` })} />
    </g>
  ))}</>;
}

/** What is drawn around the events at each step. */
const NOTES = [
  <g key="1" className="wo-cols">{['Net', 'Apps', 'Cloud', 'Logs', 'Metric', 'Trace'].map((t, i) => <text key={t} x={42 + i * 55} y="76" textAnchor="middle">{t}</text>)}</g>,
  <g key="2">{HUBS.flatMap(([x, y], h) => Array.from({ length: 8 }, (_, i) => { const p = ring(i, 8, x, y, 44); return <path key={`${h}${i}`} d={`M${x} ${y}L${p.x} ${p.y}`} />; }))}<path className="wo-dash" d="M95 110L265 130L170 285Z" /></g>,
  <g key="3">{['Services', 'Users', 'Revenue'].map((t, i) => <g key={t}><path className="wo-dash" d={`M150 200C190 200 180 ${120 + i * 80} 218 ${120 + i * 80}`} /><rect x="218" y={102 + i * 80} width="104" height="36" rx="10" /><text x="270" y={125 + i * 80} textAnchor="middle">{t}</text></g>)}</g>,
  <g key="4"><path d="M214 60V350" strokeDasharray="3 6" /><text x="206" y="52" textAnchor="end">Now</text><text x="222" y="366">15–30 min</text></g>,
  <g key="5"><text x="32" y="60">Act first</text><text x="32" y="362">Can wait</text></g>,
];

/** Option 5. Split screen: pick a step and compare the same events with and without governance. */
export default function OptionSplit() {
  const [step, setStep] = useState(1);
  return (
    <section className="sc-sec wo-5">
      <PlayInView className="sc-wrap wo-5-grid">
        <div className="wo-5-head"><p className="sc-kicker">Why Scout</p><Heading /><Lead /></div>
        <ol className="wo-5-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} data-on={i === step || undefined}>
              <button type="button" aria-expanded={i === step} onClick={() => setStep(i)}><span>{i + 1}</span>{s.title}</button>
              {i === step && <p>{s.text}</p>}
            </li>
          ))}
        </ol>
        <div className="wo-5-stage">
          <figure className="wo-5-bad">
            <figcaption><strong>Without governance</strong><span>{STEPS[step].without}</span></figcaption>
            <svg viewBox="0 0 340 400" aria-hidden="true"><Events dots={LOOSE} loose /></svg>
          </figure>
          <figure className="wo-5-good">
            <figcaption><strong>With Scout EIS</strong><span>{STEPS[step].governed}</span></figcaption>
            <svg viewBox="0 0 340 400" fill="none" aria-hidden="true">{NOTES.map((n, i) => <g key={i} className="wo-note" data-on={i === step || undefined}>{n}</g>)}<Events dots={GOVERNED[step]} /></svg>
          </figure>
        </div>
        <p className="wo-5-more"><More /></p>
      </PlayInView>
    </section>
  );
}
