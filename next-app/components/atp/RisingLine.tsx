'use client';

import './rising-line.css';
import type { CSSProperties } from 'react';
import { useMoves } from './useMoves';

const vars = (o: Record<string, string | number>) => o as CSSProperties;
const MOVES = [
  { title: 'Agentic Readiness Assessment', text: 'We evaluate your infrastructure and governance to identify high-impact deployment zones.' },
  { title: 'Transformation Roadmap Delivery', text: 'You receive a prioritized, data-driven plan with clear deployment sequences tailored to your enterprise.' },
  { title: 'Governed Agent Deployment', text: 'Agents are deployed with built-in governance and human oversight from day one.' },
  { title: 'Scale & Optimize', text: 'Continuously adapts and expands agent capabilities as your maturity grows.' },
];

/** The four stops on a 1360 x 640 sheet, and the stretch of line that leads on from each. */
const AT = [[12, 436], [352, 386], [692, 306], [1032, 186]];
const PATHS = ['M12 436C130 428 240 412 352 386', 'M352 386C470 358 584 340 692 306', 'M692 306C812 268 924 240 1032 186', 'M1032 186C1150 128 1250 78 1400 -30'];

/** "From digital to agentic": one line climbs across the section and lights up move by move, until the visitor picks one. */
export default function RisingLine() {
  const { box, on, auto, pick } = useMoves(3.6);
  return (
    <section className="rl" aria-labelledby="four-moves">
      <div className="sc-wrap rl-stage" ref={box} data-auto={auto || undefined}>
        <div className="rl-head">
          <p className="rl-kicker">Your path to agentic readiness</p>
          <h2 id="four-moves">From digital to agentic — <span>in four governed moves.</span></h2>
          <p className="rl-lead">ATP prepares your organization to operate confidently in an agentic world, starting with a rigorous assessment of your current capabilities.</p>
        </div>
        <svg className="rl-sky rl-glow" style={vars({ '--m': `${20 + on * 27}%` })} viewBox="0 0 1360 640" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="rl-fill" gradientUnits="userSpaceOnUse" x1="560" y1="330" x2="640" y2="600"><stop stopColor="#38d5f5" stopOpacity="0.3" /><stop offset="1" stopColor="#38d5f5" stopOpacity="0" /></linearGradient></defs>
          <path d={`${PATHS.map((d, i) => (i ? d.slice(d.indexOf('C')) : d)).join('')}V640H12Z`} fill="url(#rl-fill)" />
        </svg>
        <svg className="rl-sky" viewBox="0 0 1360 640" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {PATHS.map((d, i) => <g key={d} data-past={i <= on || undefined}><path className="rl-base" d={d} /><path className="rl-lit" d={d} pathLength={100} />{i === on && <path className="rl-spark" d={d} pathLength={100} />}</g>)}
        </svg>
        <ol>
          {MOVES.map((m, i) => (
            <li key={m.title} style={vars({ '--x': `${(AT[i][0] / 1360) * 100}%`, '--y': `${AT[i][1]}px` })} data-on={i === on || undefined} data-past={i <= on || undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}>
              <button type="button" aria-label={`Move ${i + 1}: ${m.title}`} aria-pressed={i === on} onClick={() => pick(i)}><i /></button>
              <span className="rl-num">0{i + 1}</span><h3>{m.title}</h3><p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
