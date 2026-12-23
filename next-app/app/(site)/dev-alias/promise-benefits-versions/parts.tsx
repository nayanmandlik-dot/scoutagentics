import type { CSSProperties } from 'react';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The page's own words. */
export const Title = () => (<><p className="sc-kicker">Key outcomes</p><h2>Benefits for <span>Enterprise</span></h2><p className="sc-lead">Real business value driven by reliable, promise-based architecture.</p></>);

const Tick = ({ x, y, r = 12 }: { x: number; y: number; r?: number }) => <><circle className="b-lit" cx={x} cy={y} r={r} /><path className="b-ink" d={`M${x - 5} ${y + 0.5}l3.7 3.7 6.5-7.5`} /></>;
/** One part fails; the failure is stopped before it reaches the others. */
const Stopped = () => (
  <svg className="b" viewBox="0 0 200 130" aria-hidden="true">
    <path className="b-warn" d="M36 65H78" strokeOpacity="0.55" strokeDasharray="3 7" /><path className="b-line" d="M122 65H186" /><path className="b-hit" pathLength={100} d="M36 65H80" />
    <circle className="b-bad" cx="22" cy="65" r="14" /><path className="b-warn" d="M17 60l10 10M27 60L17 70" />
    <g className="b-main b-guard"><path d="M100 32c9 6 18 9 27 9v24c0 20-11 32-27 40-16-8-27-20-27-40V41c9 0 18-3 27-9z" /></g><path className="b-pale" d="M90 68l7 7 14-15" />
    <Tick x={150} y={65} /><Tick x={186} y={65} />
  </svg>
);
/** The clock runs a round in no time. */
const Faster = () => (
  <svg className="b" viewBox="0 0 200 130" aria-hidden="true">
    {[42, 65, 88].map((y, i) => <path key={y} className="b-line b-dash" style={vars({ '--i': i })} d={`M${[18, 4, 18][i]} ${y}H${[52, 46, 52][i]}`} />)}
    <circle className="b-main" cx="108" cy="65" r="50" /><circle className="b-ring" cx="108" cy="65" r="50" pathLength={100} transform="rotate(-90 108 65)" />
    <path className="b-pale" d="M108 65l19 11" /><path className="b-pale b-hand" d="M108 65V32" /><circle className="b-lit" cx="108" cy="65" r="5" />
  </svg>
);
/** A lens follows the links and finds the cause. */
const Diagnose = () => (
  <svg className="b" viewBox="0 0 200 130" aria-hidden="true">
    <path className="b-soft" d="M30 86L72 34 116 74 174 36M116 74L160 108" />
    {[[30, 86], [72, 34], [174, 36], [160, 108]].map(([x, y]) => <circle key={x} className="b-node" cx={x} cy={y} r="10" />)}
    <circle className="b-node" cx="116" cy="74" r="10" /><g className="b-found"><circle className="b-bad" cx="116" cy="74" r="10" /></g>
    <g className="b-search"><circle className="b-lens" cx="116" cy="74" r="27" /><path className="b-lens" d="M97 93L78 112" strokeWidth="6" /></g>
  </svg>
);
/** Every promise is checked and linked to the next. */
const Chain = () => (
  <svg className="b" viewBox="0 0 200 130" aria-hidden="true">
    {[8, 69, 130].map((x) => <rect key={x} className="b-soft" x={x} y="42" width="62" height="46" rx="23" />)}
    {[8, 69, 130].map((x, i) => <g key={x} className="b-link" style={vars({ '--i': i })}><rect className="b-main" x={x} y="42" width="62" height="46" rx="23" /><Tick x={x + 31} y={65} /></g>)}
  </svg>
);
const around = (count: number, r: number, turn: number) => Array.from({ length: count }, (_, i) => { const a = ((i + turn) / count) * Math.PI * 2; return [Math.round(Math.cos(a) * r * 10) / 10, Math.round(Math.sin(a) * r * 10) / 10]; });
const shield = 'M0-19c6 4 12 6 18 6v15c0 13-7 21-18 26-11-5-18-13-18-26V-13c6 0 12-2 18-6z';
/** One policy in the middle, more and more agents around it. */
const Scale = () => (
  <svg className="b" viewBox="0 0 200 130" aria-hidden="true">
    {[[8, 36, 0], [16, 50, 0.5], [24, 63, 0]].map(([n, r, t], ring) => around(n, r, t).map(([x, y]) => <circle key={`${ring} ${x} ${y}`} className="b-dot" style={vars({ '--d': 0.4 + ring * 0.6 })} cx={100 + x} cy={65 + y} r={3.6 - ring * 0.5} />))}
    <path className="b-main" d={shield} transform="translate(100 61)" /><path className="b-pale" d="M93 64l5 5 10-11" />
  </svg>
);
/** The same idea, large: about 300 agents around one policy. */
export const Field = () => (
  <svg className="b" viewBox="-300 -190 600 380" aria-hidden="true">
    {[62, 88, 114, 140, 166, 192, 218, 244, 270].map((r, ring) => around(12 + ring * 6, r, (ring % 2) / 2).filter(([, y]) => Math.abs(y) < 176).map(([x, y]) => <circle key={`${ring} ${x} ${y}`} className="b-dot" style={vars({ '--d': Math.round(ring * 3) / 10 })} cx={x} cy={y} r={Math.round((5.4 - ring * 0.36) * 10) / 10} fillOpacity={Math.round((1 - ring * 0.085) * 100) / 100} />))}
    <circle r="44" fill="#38d5f5" fillOpacity="0.14" /><path className="b-main" d={shield} transform="translate(0 -5) scale(1.45)" strokeWidth="2" /><path className="b-pale" d="M-10-1l7 7 14-15" />
  </svg>
);

export const BENEFITS = [
  { title: 'Fewer Outages', text: 'Prevent cascading failures with autonomous promise enforcement.', Picture: Stopped },
  { title: 'Faster SLA', text: 'Real-time compliance checks reduce delays in critical workflows.', Picture: Faster },
  { title: 'Autonomous Diagnostics', text: 'Agents self-diagnose issues using validated causal links.', Picture: Diagnose },
  { title: 'Trustworthy Decisions', text: "Eliminate 'black box' problems with verifiable promise chains.", Picture: Chain },
  { title: 'Scalable Governance', text: 'Manage 10,000+ agents with one unified integrity policy.', Picture: Scale },
];
