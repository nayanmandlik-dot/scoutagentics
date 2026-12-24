'use client';

import './three-proofs.css';
import { COMMITMENTS, POINTS, Statement, Title, vars } from './parts';
import { useSteps } from './useSteps';

/** Many possible ways from A to B; for "Predictable Behavior" they fold into one straight line. */
const WAYS = [-88, -58, -28, 26, 48, 70].map((d, i) => `M172 0C${240 + i * 6} ${d} ${300 - i * 5} ${-d * 0.6} 360 ${d * 0.7}S500 ${d} 548 0`);

/** 4. One picture that changes with the three ideas. It plays by itself until the visitor picks one. */
export default function ThreeProofs() {
  const { box, on, auto, pick } = useSteps(3, 5);
  return (
    <section className="pv w4" aria-label="Version 4: One picture, three ideas">
      <div className="sc-wrap" ref={box}>
        <div className="w4-two">
          <div><Title /><div className="w4-say"><Statement /></div></div>
          <svg className="w4-pic" data-step={on} viewBox="0 0 720 400" fill="none" aria-hidden="true">
            <defs><radialGradient id="w4-glow"><stop stopColor="#38d5f5" stopOpacity="0.24" /><stop offset="1" stopColor="#38d5f5" stopOpacity="0" /></radialGradient></defs>
            <ellipse cx="360" cy="190" rx="350" ry="185" fill="url(#w4-glow)" />
            <g transform="translate(0 190)">
              <path className="w4-base" d="M172 0H548" />
              <g className="w4-seals">{[266, 360, 454].map((x, i) => <g key={x} style={vars({ '--i': i })}><circle cx={x} r="25" fill="#38d5f5" /><path d={`M${x - 10} 1l7 7 14-15`} stroke="#04202b" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></g>)}</g>
              <g className="w4-ways">{WAYS.map((d) => <path key={d} d={d} vectorEffect="non-scaling-stroke" />)}</g>
              <g className="w4-drift"><path d="M172 0C260 0 282-104 360-104S460 0 548 0" vectorEffect="non-scaling-stroke" /></g><circle className="w4-seen" cx="360" cy="-104" r="19" />
              <circle className="pv-agent" cx="88" r="84" /><circle className="pv-agent" cx="632" r="84" /><text x="88" y="9" fontSize="25">Agent A</text><text x="632" y="9" fontSize="25">Agent B</text>
              <text className="pv-soft w4-word" x="360" y="124" fontSize="19">Promise</text>
            </g>
            <text className="pv-soft" x="360" y="374" fontSize="20">{COMMITMENTS}</text>
          </svg>
        </div>
        <ul data-auto={auto || undefined}>{POINTS.map((p, i) => <li key={p.title} data-on={i === on || undefined}><button type="button" aria-pressed={i === on} onClick={() => pick(i)}><i key={String(i === on)} /><span className="pv-ico">{p.icon}</span><span className="pv-point"><b>{p.title}</b><em>{p.text}</em></span></button></li>)}</ul>
      </div>
    </section>
  );
}
