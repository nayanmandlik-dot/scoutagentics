import type { CSSProperties } from 'react';
import PlayInView from '../eis/PlayInView';
import './assess-art.css';

const n = (i: number) => ({ '--n': i }) as CSSProperties;
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/** Waves that differ in size and calm down before they reach the card. */
const into = (i: number) => {
  const y = 106 + i * 72, size = [34, -24, 40, -28, 36][i];
  const waves = [1, -1, 0.92, -0.8, 0.6, -0.36, 0.14].map((k, j) => `Q${-124 + j * 44} ${y - Math.round(size * k)} ${-102 + j * 44} ${y}`).join('');
  return `M-146 ${y}${waves}C226 ${y} 236 ${218 + i * 16} 330 ${218 + i * 16}H430`;
};
const out = (i: number) => `M1010 ${218 + i * 16}H1110C1210 ${218 + i * 16} 1220 ${106 + i * 72} 1300 ${106 + i * 72}H1530`;

/** "Assess before you adopt": uneven output goes in on the left of the card, checked output leaves on the right. */
export function AssessLines() {
  return (
    <PlayInView className="hca-lines">
      <svg viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid slice" {...base}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} style={n(i)}>
            <g className="hca-in"><path d={into(i)} className="hca-line" /><path d={into(i)} pathLength={1} className="hca-go" /></g>
            <path d={out(i)} className="hca-line" /><path d={out(i)} pathLength={1} className="hca-go hca-later" />
          </g>
        ))}
      </svg>
    </PlayInView>
  );
}

const VOICE = [6, 12, 20, 11, 24, 15, 21, 10, 6];
const LINKS = ['M80 214v-26q0-14 14-14h16q14 0 14-14v-22', 'M160 214v-76', 'M240 214v-26q0-14-14-14h-16q-14 0-14-14v-22'];

/** AWS card: a voice in the cloud, with three connections. */
export function CloudArt() {
  return (
    <PlayInView className="hca-art">
      <svg viewBox="0 0 320 260" {...base}>
        <path d="M96 138a42 42 0 0 1-4-84 58 58 0 0 1 110-14 49 49 0 0 1 24 98z" className="hca-soft" />
        {VOICE.map((h, i) => <path key={i} d={`M${124 + i * 9} ${92 - h}v${2 * h}`} className="hca-voice" style={n(i)} />)}
        {LINKS.map((d, i) => <g key={d} style={n(i)}><path d={d} className="hca-faint" /><path d={d} pathLength={1} className="hca-up" /><circle cx={80 + i * 80} cy="226" r="12" className="hca-soft" /><circle cx={80 + i * 80} cy="226" r="4" className="hca-dot" /></g>)}
      </svg>
    </PlayInView>
  );
}

/** Privacy card: a lock, with four checks around it that light up in turn. */
export function LockArt() {
  return (
    <PlayInView className="hca-art">
      <svg viewBox="0 0 320 260" {...base}>
        <circle cx="160" cy="130" r="74" className="hca-soft" />
        <path d="M160 24a106 106 0 0 1 92 53M68 183A106 106 0 0 1 57 105M219 218a106 106 0 0 1-78 16" className="hca-turn" />
        <path d="M138 118v-16a22 22 0 0 1 44 0v16" /><rect x="124" y="118" width="72" height="54" rx="11" className="hca-body" /><path d="M160 140v11" strokeWidth="4" />
        {[[85, 55], [235, 55], [235, 205], [85, 205]].map(([x, y], i) => <g key={i} style={n(i)}><circle cx={x} cy={y} r="13" className="hca-spot" /><path d={`m${x - 5} ${y} 4 4 7-8`} /></g>)}
      </svg>
    </PlayInView>
  );
}
