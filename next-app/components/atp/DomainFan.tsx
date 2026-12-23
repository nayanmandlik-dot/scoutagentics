import './domain-fan.css';
import type { CSSProperties } from 'react';
import PlayInView from '../eis/PlayInView';

const DOMAINS = ['Operational Health', 'Security & Compliance', 'FinOps', 'Cloud', 'Lifecycle Management', 'Reporting', 'SRE', 'Product Management', 'Architecture', '…and more'];

/** Every name has a row of this height (also in domain-fan.css); the lines end in the middle of the rows. */
const ROW = 52;
const TALL = ROW * DOMAINS.length;
const order = (i: number) => ({ '--i': i }) as CSSProperties;
const line = (i: number) => `M0 ${TALL / 2}C190 ${TALL / 2} 170 ${ROW * (i + 0.5)} 400 ${ROW * (i + 0.5)}`;

/** "Coordinated AI agents across every domain": fine lines run from ATP to each domain, and a light travels out to each in turn. */
export default function DomainFan() {
  return (
    <section className="dmf" id="agentic-domains" aria-labelledby="domains-title">
      <PlayInView className="sc-wrap dmf-two">
        <div>
          <p className="dmf-kicker">Agents for every area of your company</p>
          <h2 id="domains-title">Coordinated AI agents across <span>every domain.</span></h2>
          <p className="dmf-lead">ATP delivers enterprise-wide event intelligence plus coordinated AI agents dedicated to every part of your business.</p>
        </div>
        <div className="dmf-fan">
          <b>ATP</b>
          <svg viewBox={`0 0 400 ${TALL}`} preserveAspectRatio="none" fill="none" aria-hidden="true">
            <defs><linearGradient id="dmf-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0"><stop stopColor="#38d5f5" stopOpacity="0.75" /><stop offset="1" stopColor="#8fc3d3" stopOpacity="0.32" /></linearGradient></defs>
            {DOMAINS.map((name, i) => (
              <g key={name} style={order(i)}>
                <path d={line(i)} stroke="url(#dmf-fade)" strokeWidth="1.5" strokeDasharray={i === DOMAINS.length - 1 ? '3 6' : undefined} />
                <path className="dmf-spark" d={line(i)} pathLength={100} />
              </g>
            ))}
          </svg>
          <ul>{DOMAINS.map((name, i) => <li key={name} style={order(i)}><i /><span>{name}</span></li>)}</ul>
        </div>
      </PlayInView>
    </section>
  );
}
