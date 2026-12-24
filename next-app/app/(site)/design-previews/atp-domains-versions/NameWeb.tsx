'use client';

import './name-web.css';
import { DOMAINS, Head, vars } from './parts';
import { useSteps } from './useSteps';

/** Where each name sits on a 1360 x 410 sheet, how wide it is, and which names work together. */
const AT = [[140, 84], [330, 226], [476, 50], [644, 166], [596, 344], [806, 60], [884, 246], [1090, 132], [1078, 334], [1284, 238]];
const WIDE = DOMAINS.map((name) => name.length * 11.6 + 40);
const LINKS = [[0, 1], [0, 2], [1, 2], [1, 3], [1, 4], [2, 3], [2, 5], [3, 4], [3, 5], [3, 6], [4, 6], [5, 6], [5, 7], [6, 7], [6, 8], [7, 8], [7, 9], [8, 9]];
const path = (a: number, b: number) => `M${AT[a].join(' ')}L${AT[b].join(' ')}`;

/** 3. The names themselves form a web. Each lights up in turn and sends a light to the names it works with. */
export default function NameWeb() {
  const { box, on, pick } = useSteps(DOMAINS.length, 2.4);
  const near = LINKS.filter((l) => l.includes(on)).map(([a, b]) => (a === on ? b : a));
  return (
    <section className="pv d3" aria-label="Version 3: Connected names">
      <div className="sc-wrap" ref={box}>
        <Head />
        <div className="d3-web">
          <svg viewBox="0 0 1360 410" fill="none" aria-hidden="true">
            <defs><mask id="d3-gaps" maskUnits="userSpaceOnUse" x="0" y="0" width="1360" height="410"><rect width="1360" height="410" fill="#fff" />{AT.map(([x, y], i) => <rect key={i} x={x - WIDE[i] / 2} y={y - 25} width={WIDE[i]} height="50" rx="25" fill="#000" />)}</mask></defs>
            <g mask="url(#d3-gaps)">
              {LINKS.map(([a, b]) => <path key={`${a}-${b}`} className="d3-link" data-on={a === on || b === on || undefined} d={path(a, b)} />)}
              {near.map((n) => <path key={`${on}-${n}`} className="d3-spark" d={path(on, n)} pathLength={100} />)}
            </g>
          </svg>
          <ul>{DOMAINS.map((name, i) => <li key={name} style={vars({ '--x': `${(AT[i][0] / 1360) * 100}%`, '--y': `${(AT[i][1] / 410) * 100}%` })} data-on={i === on || undefined} data-near={near.includes(i) || undefined}><button type="button" aria-pressed={i === on} onClick={() => pick(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}>{name}</button></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
