import type { CSSProperties, ReactNode } from 'react';

export const step = (i: number) => ({ '--i': i }) as CSSProperties;

/** The section's own words, unchanged. */
export const Heading = () => <><p className="sc-kicker">The AI challenge</p><h2>AI Adoption Is Accelerating. <br />AI Governance Must Keep Pace.</h2></>;
export const Lead = () => <p className="sc-lead">Organizations are rapidly deploying AI across every department — but many lack the visibility, standards, and oversight needed to manage AI at scale. Without governance, organizations face:</p>;
export const Foot = () => <p className="cv-foot">Scout helps organizations scale AI responsibly by putting <strong>governance at the center of every solution.</strong></p>;

const STRAYS = [[46, 46], [84, 150], [38, 176], [104, 88], [262, 40], [318, 78], [286, 128], [332, 172], [250, 186], [120, 196], [216, 22], [128, 30]];
const Doc = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y}h20l9 9v27h-29zM${x + 7} ${y + 17}h15M${x + 7} ${y + 25}h11`} />;

/** One small picture per risk, in the order of `risks` in data/home.ts. Amber is the problem, teal is what is known. */
const PICTURES: ReactNode[] = [
  // agents spreading outside the known ones
  <>
    {STRAYS.map(([x, y], i) => <g key={`${x}${y}`} className="rk-pop" style={step(i)}><path className="rk-thread" d={`M${x} ${y}L184 110`} /><rect className="rk-amber" x={x - 9} y={y - 9} width="18" height="18" rx="6" /></g>)}
    <rect className="rk-cover" x="140" y="66" width="88" height="88" rx="18" />
    <path className="rk-calm" d="M166 94h36v32h-36zM166 94l36 32M202 94l-36 32" />
    {[[166, 94], [202, 94], [166, 126], [202, 126]].map(([x, y]) => <circle key={`${x}${y}`} className="rk-teal" cx={x} cy={y} r="8" />)}
  </>,
  // one request, three different answers
  <>
    <rect className="rk-box" x="18" y="88" width="122" height="44" rx="14" /><text x="79" y="115">Same request</text>
    {['Approved', 'Rejected', 'On hold'].map((t, i) => <g key={t}><path className="rk-thread rk-solid" d={`M140 110C182 110 178 ${46 + i * 64} 222 ${46 + i * 64}`} /><path className="rk-run" pathLength="100" d={`M140 110C182 110 178 ${46 + i * 64} 222 ${46 + i * 64}`} style={step(i * 3)} /><rect className="rk-warn" x="222" y={26 + i * 64} width="112" height="40" rx="13" /><text x="278" y={51 + i * 64}>{t}</text></g>)}
  </>,
  // a confident answer with an invented line
  <>
    <path className="rk-box" d="M58 28h244a18 18 0 0 1 18 18v104a18 18 0 0 1-18 18H112l-30 26v-26H58a18 18 0 0 1-18-18V46a18 18 0 0 1 18-18z" />
    <path className="rk-text" d="M66 60h208M66 82h160M66 138h120" />
    <rect className="rk-warn rk-blink" x="58" y="97" width="244" height="26" rx="8" /><path className="rk-text rk-hot" d="M70 110h142" /><text className="rk-small" x="262" y="115">No source</text>
  </>,
  // records leaving through an open lock
  <>
    <rect className="rk-known" x="22" y="38" width="166" height="146" rx="20" />
    <g className="rk-calm"><Doc x={48} y={62} /><Doc x={90} y={62} /><Doc x={48} y={118} /><Doc x={90} y={118} /></g>
    <g className="rk-lock"><path d="M176 100v-15a13 13 0 0 1 25-5" /><rect className="rk-amber" x="166" y="100" width="44" height="34" rx="9" /></g>
    {[0, 1, 2].map((i) => <g key={i} className="rk-leave" style={step(i * 4)}><Doc x={226} y={94} /></g>)}
  </>,
  // work goes in and comes out; nobody sees the middle
  <>
    <path className="rk-thread rk-solid" d="M24 110h92M244 110h92" /><path className="rk-run" pathLength="100" d="M24 110h92" /><path className="rk-run" pathLength="100" d="M244 110h92" style={step(4)} />
    <circle className="rk-teal" cx="24" cy="110" r="9" /><circle className="rk-amber" cx="336" cy="110" r="9" />
    <rect className="rk-dark" x="116" y="46" width="128" height="128" rx="24" />
    <path className="rk-eye" d="M146 110s12-22 34-22 34 22 34 22-12 22-34 22-34-22-34-22zM180 101a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM154 138l52-56" />
  </>,
];
export const RiskPicture = ({ of }: { of: number }) => <svg className="rk" viewBox="0 0 360 220" fill="none" aria-hidden="true">{PICTURES[of]}</svg>;
