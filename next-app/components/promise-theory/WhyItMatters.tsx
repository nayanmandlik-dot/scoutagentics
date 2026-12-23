import './why-it-matters.css';
import type { CSSProperties } from 'react';
import PlayInView from '../eis/PlayInView';

const order = (i: number) => ({ '--i': i }) as CSSProperties;

const Tick = ({ x, y }: { x: number; y: number }) => <><circle className="wim-ok" cx={x} cy={y} r="13" /><path className="wim-ink" d={`M${x - 5.5} ${y + 0.5}l4 4 7-8`} /></>;
/** Something breaks and the work takes another way. */
const Reroute = () => (
  <svg className="wim-draw" viewBox="0 0 240 120" aria-hidden="true">
    <path className="wim-way" d="M20 60L94 98 168 60H220" /><path className="wim-way wim-was" d="M20 60L94 22 168 60" style={{ opacity: 0 }} /><path className="wim-off wim-now" d="M20 60L94 22 168 60" />
    <path className="wim-spark" pathLength={100} d="M20 60L94 22 168 60H220" /><path className="wim-spark wim-second" pathLength={100} d="M20 60L94 98 168 60H220" />
    {[[20, 60], [94, 98], [168, 60], [220, 60]].map(([x, y]) => <circle key={x} className="wim-node" cx={x} cy={y} r="11" />)}
    <circle className="wim-node" cx="94" cy="22" r="11" /><g className="wim-now"><circle className="wim-down" cx="94" cy="22" r="11" /><path className="wim-warn" d="M90 18l8 8M98 18l-8 8" /></g>
  </svg>
);
/** A black box turns clear and shows the steps inside. */
const ClearBox = () => (
  <svg className="wim-draw" viewBox="0 0 240 120" aria-hidden="true">
    <path className="wim-way" d="M8 60H46M194 60H232" /><rect className="wim-box" x="48" y="12" width="144" height="96" rx="20" />
    {[80, 120, 160].map((x, i) => <g key={x} className="wim-in" style={order(i)}>{i < 2 && <path className="wim-way" d={`M${x + 13} 60H${x + 27}`} />}<Tick x={x} y={60} /></g>)}
  </svg>
);
/** A flaky line corrects itself and runs straight. */
const Steady = () => (
  <svg className="wim-draw" viewBox="0 0 240 120" aria-hidden="true">
    <path className="wim-off" d="M8 60H232" /><path className="wim-warn" d="M8 60L20 26 34 96 48 20 62 88 76 38 88 74 100 60" /><path className="wim-way" d="M100 60H208" />
    <path className="wim-spark wim-long" pathLength={100} d="M8 60L20 26 34 96 48 20 62 88 76 38 88 74 100 60H208" /><g className="wim-end"><Tick x={220} y={60} /></g>
  </svg>
);
/** The check before the action: one is stopped, one goes through. */
const Guard = () => (
  <svg className="wim-draw" viewBox="0 0 240 120" aria-hidden="true">
    <path className="wim-warn" d="M8 34H90" strokeOpacity="0.6" /><path className="wim-way" d="M8 86H208" />
    <path className="wim-spark wim-half" pathLength={100} d="M8 34H86" /><path className="wim-spark wim-long" pathLength={100} d="M8 86H208" />
    <path className="wim-shield" d="M120 8c11 8 22 11 34 11v35c0 28-14 46-34 56-20-10-34-28-34-56V19c12 0 23-3 34-11z" /><path className="wim-way" d="M107 60l9 9 18-19" strokeWidth="4" />
    <g className="wim-stop"><circle className="wim-down" cx="72" cy="34" r="12" /><path className="wim-warn" d="M68 30l8 8M76 30l-8 8" /></g><g className="wim-end"><Tick x={220} y={86} /></g>
  </svg>
);

const REASONS = [
  { title: 'Reliability in Distributed Systems', text: "In complex enterprise environments, things break. Promise Theory assumes failure is possible and builds resilience directly into the agent's commitment protocol.", Picture: Reroute },
  { title: 'Reduced Ambiguity', text: "Eliminate the 'black box' problem. Every decision is result of a verified promise, making decision chains transparent and logical.", Picture: ClearBox },
  { title: 'Stable Automation', text: 'Stop chasing flaky scripts. Promise-based agents self-correct and only proceed when conditions match their reliability guarantees.', Picture: Steady },
  { title: 'Lower Operational Risk', text: 'By validating intent before action, Scout drastically reduces the risk of hallucinated or unauthorized changes to your infrastructure.', Picture: Guard },
];

/** "Why It Matters for Enterprise IT": each card has a small moving picture of its reason while a light moves over the four cards. */
export default function WhyItMatters() {
  return (
    <section className="wim" aria-labelledby="why-it-matters">
      <PlayInView className="sc-wrap wim-play">
        <div className="wim-head">
          <p className="wim-kicker">Enterprise grade</p>
          <h2 id="why-it-matters">Why It Matters for <span>Enterprise IT</span></h2>
          <p className="wim-lead">Traditional automation is fragile. Promise Theory provides the resilience needed for trusted AI at scale.</p>
        </div>
        <ul>
          {REASONS.map(({ title, text, Picture }, i) => (
            <li key={title} style={order(i)}>
              <div className="wim-pic"><Picture /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </PlayInView>
    </section>
  );
}
