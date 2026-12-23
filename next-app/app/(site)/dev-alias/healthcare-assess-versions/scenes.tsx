import type { CSSProperties } from 'react';

const n = (i: number) => ({ '--n': i }) as CSSProperties;
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/** Top line: the agent is simply on. Bottom line: its output, where Scout's target finds the part that is wrong and puts it right. */
export const Integrity = () => (
  <svg className="hs-art" viewBox="0 0 520 280" {...base}>
    <path d="M20 66h480" className="hs-faint" /><path d="M20 66h480" pathLength={1} className="hs-run" />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={40 + i * 55} cy="66" r="5" className="hs-dot" />)}
    <path d="M20 190c22-34 38-34 60 0s38 34 60 0 38-34 60 0 38 34 60 0" />
    <path d="M260 190c10-26 20-58 32-40s8 74 24 66 12-70 26-52 6 26 18 26" className="hs-wrong" />
    <path d="M260 190c22-34 38-34 60 0 14 22 26 22 40 0" className="hs-right" />
    <path d="M360 190c22-34 38-34 60 0s38 34 60 0" />
    <g className="hs-target"><circle cx="310" cy="186" r="62" /><circle cx="310" cy="186" r="48" strokeDasharray="52 23.400" /><path d="M310 112v24M310 236v24M236 186h24M360 186h24" /></g>
    <g className="hs-tick"><circle cx="354" cy="142" r="15" /><path d="m347 142 5 5 9-10" /></g>
  </svg>
);

/** Three connections are made to the customer's cloud. */
export const Cloud = () => (
  <svg className="hs-art" viewBox="0 0 320 260" {...base}>
    <path d="M96 138a42 42 0 0 1-4-84 58 58 0 0 1 110-14 49 49 0 0 1 24 98z" className="hs-soft" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${124 + i * 9} ${92 - [6, 12, 20, 11, 24, 15, 21, 10, 6][i]}v${2 * [6, 12, 20, 11, 24, 15, 21, 10, 6][i]}`} className="hs-voice" style={n(i)} />)}
    {['M80 214v-26q0-14 14-14h16q14 0 14-14v-22', 'M160 214v-76', 'M240 214v-26q0-14-14-14h-16q-14 0-14-14v-22'].map((d, i) => <g key={d} style={n(i)}><path d={d} className="hs-faint" /><path d={d} pathLength={1} className="hs-up" /><circle cx={80 + i * 80} cy="226" r="12" className="hs-soft" /><circle cx={80 + i * 80} cy="226" r="4" className="hs-dot" /></g>)}
  </svg>
);

/** A lock inside Scout's rings; four things around it are checked in turn. */
export const Lock = () => (
  <svg className="hs-art" viewBox="0 0 320 260" {...base}>
    <circle cx="160" cy="130" r="74" className="hs-soft" />
    <g className="hs-turn"><path d="M160 24a106 106 0 0 1 92 53M68 183A106 106 0 0 1 57 105M219 218a106 106 0 0 1-78 16" /></g>
    <path d="M138 118v-16a22 22 0 0 1 44 0v16" className="hs-shackle" /><rect x="124" y="118" width="72" height="54" rx="11" className="hs-body" /><path d="M160 140v11" strokeWidth="4" />
    {[[85, 55], [235, 55], [235, 205], [85, 205]].map(([x, y], i) => <g key={i} style={n(i)}><circle cx={x} cy={y} r="13" className="hs-spot" /><path d={`m${x - 5} ${y} 4 4 7-8`} /></g>)}
  </svg>
);

/** Uneven output comes in from the left; checked output leaves on the right. Sits behind the card. */
export function Through() {
  const rows = [0, 1, 2, 3, 4];
  const into = (i: number) => { // waves that differ in size and calm down before they reach the card
    const y = 106 + i * 72, size = [34, -24, 40, -28, 36][i], waves = [1, -1, 0.92, -0.8, 0.6, -0.36, 0.14].map((k, j) => `Q${-124 + j * 44} ${y - Math.round(size * k)} ${-102 + j * 44} ${y}`).join('');
    return `M-146 ${y}${waves}C226 ${y} 236 ${218 + i * 16} 330 ${218 + i * 16}H430`;
  };
  const out = (i: number) => `M1010 ${218 + i * 16}H1110C1210 ${218 + i * 16} 1220 ${106 + i * 72} 1300 ${106 + i * 72}H1530`;
  return (
    <svg className="hs-through" viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid slice" {...base}>
      {rows.map((i) => <g key={i} style={n(i)}><g className="hs-in"><path d={into(i)} className="hs-faint" /><path d={into(i)} pathLength={1} className="hs-go" /></g><g><path d={out(i)} className="hs-faint" /><path d={out(i)} pathLength={1} className="hs-go hs-later" /></g></g>)}
    </svg>
  );
}
