'use client';

import './rising-line.css';
import { Head, MOVES, num, vars } from './parts';
import { useMoves } from './useMoves';

/** The four stops on a 1360 x 640 sheet, and the stretch of line that leads on from each. */
const AT = [[12, 436], [352, 386], [692, 306], [1032, 186]];
const PATHS = ['M12 436C130 428 240 412 352 386', 'M352 386C470 358 584 340 692 306', 'M692 306C812 268 924 240 1032 186', 'M1032 186C1150 128 1250 78 1400 -30'];

/** 3. No boxes: one line climbs from digital to agentic, and lights up move by move. */
export default function RisingLine() {
  const { box, on, auto, pick } = useMoves(3.6);
  return (
    <section className="pv p3" aria-label="Version 3: Rising line">
      <div className="sc-wrap p3-stage" ref={box} data-auto={auto || undefined}>
        <Head />
        <svg className="p3-sky p3-glow" style={vars({ '--m': `${20 + on * 27}%` })} viewBox="0 0 1360 640" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="p3-fill" gradientUnits="userSpaceOnUse" x1="560" y1="330" x2="640" y2="600"><stop stopColor="#38d5f5" stopOpacity="0.3" /><stop offset="1" stopColor="#38d5f5" stopOpacity="0" /></linearGradient></defs>
          <path d={`${PATHS.map((d, i) => (i ? d.slice(d.indexOf('C')) : d)).join('')}V640H12Z`} fill="url(#p3-fill)" />
        </svg>
        <svg className="p3-sky" viewBox="0 0 1360 640" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {PATHS.map((d, i) => <g key={d} data-past={i <= on || undefined}><path className="p3-base" d={d} /><path className="p3-lit" d={d} pathLength={100} />{i === on && <path className="p3-spark" d={d} pathLength={100} />}</g>)}
        </svg>
        <ol>
          {MOVES.map((m, i) => (
            <li key={m.title} style={vars({ '--x': `${(AT[i][0] / 1360) * 100}%`, '--y': `${AT[i][1]}px` })} data-on={i === on || undefined} data-past={i <= on || undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}>
              <button type="button" aria-label={`Move ${i + 1}: ${m.title}`} aria-pressed={i === on} onClick={() => pick(i)}><i /></button>
              <span className="pv-num">{num(i)}</span><h3>{m.title}</h3><p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
