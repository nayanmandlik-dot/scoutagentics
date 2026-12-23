import './enterprise-benefits.css';
import type { CSSProperties } from 'react';
import PlayInView from '../eis/PlayInView';

const vars = (o: Record<string, number>) => o as CSSProperties;

const Tick = ({ x, y, r = 12 }: { x: number; y: number; r?: number }) => <><circle className="bfe-lit" cx={x} cy={y} r={r} /><path className="bfe-ink" d={`M${x - 5} ${y + 0.5}l3.7 3.7 6.5-7.5`} /></>;
/** One part fails; the failure is stopped before it reaches the others. */
const Stopped = () => (
  <svg className="bfe-draw" viewBox="0 0 200 130" aria-hidden="true">
    <path className="bfe-warn" d="M36 65H78" strokeOpacity="0.55" strokeDasharray="3 7" /><path className="bfe-line" d="M122 65H186" /><path className="bfe-hit" pathLength={100} d="M36 65H80" />
    <circle className="bfe-bad" cx="22" cy="65" r="14" /><path className="bfe-warn" d="M17 60l10 10M27 60L17 70" />
    <g className="bfe-main bfe-guard"><path d="M100 32c9 6 18 9 27 9v24c0 20-11 32-27 40-16-8-27-20-27-40V41c9 0 18-3 27-9z" /></g><path className="bfe-pale" d="M90 68l7 7 14-15" />
    <Tick x={150} y={65} /><Tick x={186} y={65} />
  </svg>
);
/** The clock runs a round in no time. */
const Faster = () => (
  <svg className="bfe-draw" viewBox="0 0 200 130" aria-hidden="true">
    {[42, 65, 88].map((y, i) => <path key={y} className="bfe-line bfe-dash" style={vars({ '--i': i })} d={`M${[18, 4, 18][i]} ${y}H${[52, 46, 52][i]}`} />)}
    <circle className="bfe-main" cx="108" cy="65" r="50" /><circle className="bfe-ring" cx="108" cy="65" r="50" pathLength={100} transform="rotate(-90 108 65)" />
    <path className="bfe-pale" d="M108 65l19 11" /><path className="bfe-pale bfe-hand" d="M108 65V32" /><circle className="bfe-lit" cx="108" cy="65" r="5" />
  </svg>
);
/** A lens follows the links and finds the cause. */
const Diagnose = () => (
  <svg className="bfe-draw" viewBox="0 0 200 130" aria-hidden="true">
    <path className="bfe-soft" d="M30 86L72 34 116 74 174 36M116 74L160 108" />
    {[[30, 86], [72, 34], [174, 36], [160, 108]].map(([x, y]) => <circle key={x} className="bfe-node" cx={x} cy={y} r="10" />)}
    <circle className="bfe-node" cx="116" cy="74" r="10" /><g className="bfe-found"><circle className="bfe-bad" cx="116" cy="74" r="10" /></g>
    <g className="bfe-search"><circle className="bfe-lens" cx="116" cy="74" r="27" /><path className="bfe-lens" d="M97 93L78 112" strokeWidth="6" /></g>
  </svg>
);
/** Every promise is checked and linked to the next. */
const Chain = () => (
  <svg className="bfe-draw" viewBox="0 0 200 130" aria-hidden="true">
    {[8, 69, 130].map((x) => <rect key={x} className="bfe-soft" x={x} y="42" width="62" height="46" rx="23" />)}
    {[8, 69, 130].map((x, i) => <g key={x} className="bfe-link" style={vars({ '--i': i })}><rect className="bfe-main" x={x} y="42" width="62" height="46" rx="23" /><Tick x={x + 31} y={65} /></g>)}
  </svg>
);
const around = (count: number, r: number, turn: number) => Array.from({ length: count }, (_, i) => { const a = ((i + turn) / count) * Math.PI * 2; return [Math.round(Math.cos(a) * r * 10) / 10, Math.round(Math.sin(a) * r * 10) / 10]; });
const shield = 'M0-19c6 4 12 6 18 6v15c0 13-7 21-18 26-11-5-18-13-18-26V-13c6 0 12-2 18-6z';
/** One policy in the middle, more and more agents around it. */
const Scale = () => (
  <svg className="bfe-draw" viewBox="0 0 200 130" aria-hidden="true">
    {[[8, 36, 0], [16, 50, 0.5], [24, 63, 0]].map(([n, r, t], ring) => around(n, r, t).map(([x, y]) => <circle key={`${ring} ${x} ${y}`} className="bfe-dot" style={vars({ '--d': 0.4 + ring * 0.6 })} cx={100 + x} cy={65 + y} r={3.6 - ring * 0.5} />))}
    <path className="bfe-main" d={shield} transform="translate(100 61)" /><path className="bfe-pale" d="M93 64l5 5 10-11" />
  </svg>
);
const BENEFITS = [
  { title: 'Fewer Outages', text: 'Prevent cascading failures with autonomous promise enforcement.', Picture: Stopped },
  { title: 'Faster SLA', text: 'Real-time compliance checks reduce delays in critical workflows.', Picture: Faster },
  { title: 'Autonomous Diagnostics', text: 'Agents self-diagnose issues using validated causal links.', Picture: Diagnose },
  { title: 'Trustworthy Decisions', text: "Eliminate 'black box' problems with verifiable promise chains.", Picture: Chain },
  { title: 'Scalable Governance', text: 'Manage 10,000+ agents with one unified integrity policy.', Picture: Scale },
];

/** "Benefits for Enterprise": each card has a small moving picture of its benefit while a light moves over the five cards. */
export default function EnterpriseBenefits() {
  return (
    <section className="bfe" aria-labelledby="enterprise-benefits">
      <PlayInView className="sc-wrap bfe-play">
        <div className="bfe-head">
          <p className="bfe-kicker">Key outcomes</p>
          <h2 id="enterprise-benefits">Benefits for <span>Enterprise</span></h2>
          <p className="bfe-lead">Real business value driven by reliable, promise-based architecture.</p>
        </div>
        <ul>
          {BENEFITS.map(({ title, text, Picture }, i) => (
            <li key={title} style={vars({ '--i': i })}>
              <div className="bfe-pic"><Picture /></div>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </PlayInView>
    </section>
  );
}
