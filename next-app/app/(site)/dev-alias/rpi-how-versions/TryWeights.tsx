'use client';

import './try-weights.css';
import { useState } from 'react';
import { Custom, FACTORS, Ring, Title, vars } from './parts';

const START = FACTORS.map((f) => f.share);
const LOW = 5;
const HIGH = 85;

/** One weight changes; the other three share the rest in their present proportion. The total is always 100. */
function change(now: number[], at: number, value: number) {
  const next = [...now];
  next[at] = Math.min(HIGH, Math.max(LOW, value));
  const others = now.map((_, i) => i).filter((i) => i !== at);
  const spare = 100 - next[at] - LOW * others.length;
  const sum = others.reduce((a, i) => a + now[i] - LOW, 0);
  others.forEach((i) => { next[i] = LOW + Math.floor(sum ? ((now[i] - LOW) / sum) * spare : spare / others.length); });
  for (let left = 100 - next.reduce((a, b) => a + b, 0), k = 0; left > 0; left--, k++) next[others[k % others.length]]++;
  return next;
}

/** 4. "Customize the weight of each factor": the visitor can do it right here, and the ring follows. */
export default function TryWeights() {
  const [shares, setShares] = useState(START);
  const changed = shares.some((s, i) => s !== START[i]);
  return (
    <section className="pv w4" aria-label="Version 4: Try the weights">
      <div className="sc-wrap">
        <div className="pv-mid"><Title /></div>
        <div className="w4-two pv-glass">
          <div className="w4-ring"><Ring shares={shares} /><b className="pv-num">RI²</b></div>
          <div>
            <ul>{FACTORS.map(({ name, text }, i) => <li key={name} data-f={i}><label htmlFor={`w4-${i}`}><span><strong>{name}</strong>{text}</span><b className="pv-num">{shares[i]}%</b></label><input id={`w4-${i}`} type="range" min={LOW} max={HIGH} value={shares[i]} style={vars({ '--at': `${((shares[i] - LOW) / (HIGH - LOW)) * 100}%` })} onChange={(e) => setShares(change(shares, i, Number(e.target.value)))} /></li>)}</ul>
          </div>
        </div>
        <div className="w4-own"><div><Custom /></div><button type="button" disabled={!changed} onClick={() => setShares(START)}>Reset</button></div>
      </div>
    </section>
  );
}
