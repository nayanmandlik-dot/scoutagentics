'use client';

import './clear-picture.css';
import { Book, DELIVERS, ITEMS, Lead, Title, vars } from './parts';
import { useSteps } from './useSteps';

type Dot = [number, number, number];
/** Twelve known agents and systems, then four shadow agents that only show up from step 2 on. Six pictures of [x, y, size]. */
const KNOWN = 12, HIDDEN = [[198, 158], [378, 284], [558, 152], [566, 292]];
const VALUE = [30, 14, 20, 44, 12, 24, 36, 16, 11, 22, 13, 18, 26, 12, 15, 10];
const row = (i: number): Dot => [110 + (i % 4) * 180, 90 + Math.floor(i / 4) * 130, 11];
const SPREAD = [[150, 250], [268, 330], [372, 292], [236, 128], [462, 344], [520, 246], [404, 134], [92, 118], [612, 328], [640, 150], [330, 210], [560, 92], [160, 366], [472, 52], [676, 246], [310, 46]];
const RANK = VALUE.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).map(([, i]) => i);
const place = (i: number, step: number): Dot => {
  const [x, y] = SPREAD[i], r = RANK.indexOf(i);
  if (step < 2) return i < KNOWN ? row(i) : [HIDDEN[i - KNOWN][0], HIDDEN[i - KNOWN][1], 11];
  if (step < 4) return [x, y, VALUE[i]];
  const before = RANK.slice(0, r).reduce((sum, k) => sum + VALUE[k] * 1.76 + 6, 0);
  if (step === 4) return [34 + before + VALUE[i] * 0.88, 256 - VALUE[i] * 0.88, VALUE[i] * 0.88];
  const t = r / (KNOWN + 3);
  return [54 + t * 650, 330 - t * 210 - Math.sin(t * Math.PI * 2) * 52, r % 5 === 0 ? 19 : 8];
};
const GAPS = [6, 12, 9];
const ROUTE = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return `${i ? 'L' : 'M'}${(54 + t * 650).toFixed(1)} ${(330 - t * 210 - Math.sin(t * Math.PI * 2) * 52).toFixed(1)}`; }).join('');

/** 4. One picture that gets clearer with every result: what you have, what was hidden, what is worth it, what is missing, what comes first, the way there. */
export default function ClearPicture() {
  const { box, on, auto, pick } = useSteps(ITEMS.length, 3.6);
  return (
    <section className="pv a4" aria-label="Version 4: The picture gets clearer">
      <div className="sc-wrap" ref={box} data-auto={auto || undefined}>
        <div className="a4-head"><div><Title /></div><div><Lead /><Book /></div></div>
        <div className="a4-two">
          <svg viewBox="0 0 760 400" fill="none" aria-hidden="true" data-step={on}>
            <g className="a4-rows">{[90, 220, 350].map((y) => <path key={y} d={`M40 ${y}H720`} />)}</g>
            <path className="a4-route" d={ROUTE} pathLength={100} />
            <path className="a4-floor" d="M34 260H716" />
            {VALUE.map((_, i) => { const [x, y, r] = place(i, on), dark = i >= KNOWN; return (
              <g key={i} className="a4-dot" style={vars({ '--i': i, transform: `translate(${x}px, ${y}px)`, opacity: dark && on === 0 ? 0 : 1 })} data-shadow={(dark && on < 4) || undefined} data-top={(on >= 2 && RANK.indexOf(i) < 3) || undefined} data-gap={(on === 3 && GAPS.includes(i)) || undefined}>
                <circle className="a4-ball" r="10" style={{ transform: `scale(${(r / 10).toFixed(2)})` }} />
                {GAPS.includes(i) && <circle className="a4-gap" r={VALUE[i] + 9} />}
                {dark && <circle className="a4-ping" r="13" />}
              </g>
            ); })}
          </svg>
          <div>
            <h3 className="a4-sub">{DELIVERS}</h3>
            <ul>{ITEMS.map(([a, b], i) => <li key={a} data-on={i === on || undefined}><button type="button" aria-pressed={i === on} onClick={() => pick(i)}><b>{a}</b> {b}</button><i aria-hidden="true" /></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
