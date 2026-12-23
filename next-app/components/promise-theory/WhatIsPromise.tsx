import './what-is-promise.css';
import type { CSSProperties } from 'react';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';

/** Two line icons that the shared icon set does not have. */
const Line = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const POINTS = [
  { icon: <Line d="M10 13.5a4.6 4.6 0 0 0 6.9.5l2.8-2.8a4.6 4.6 0 0 0-6.5-6.5L11.6 6.3M14 10.5a4.6 4.6 0 0 0-6.9-.5l-2.8 2.8a4.6 4.6 0 0 0 6.5 6.5l1.6-1.6" />, title: 'Reliability via Commitments', text: "Agents don't just 'try'—they make verifiable promises about outcomes, creating a chain of accountability." },
  { icon: <Line d="M12 4v16M7.5 20h9M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" />, title: 'Predictable Behavior', text: 'By modeling cooperation as promises, system behavior becomes deterministic rather than probabilistic.' },
  { icon: <Icon name="eye" />, title: 'Outcome Governance', text: 'Every decision is measured against the initial promise, allowing for instant drift detection and correction.' },
];

/** "What is Promise Theory?": a promise travels from Agent A to Agent B while a light moves over the three cards. */
export default function WhatIsPromise() {
  return (
    <section className="wpt" aria-labelledby="what-is-promise">
      <PlayInView className="sc-wrap wpt-play">
        <div className="wpt-head">
          <p className="wpt-kicker">Scientific foundation</p>
          <h2 id="what-is-promise">What is <span>Promise Theory?</span></h2>
          <p className="wpt-lead">A scientific framework designed to make autonomous systems reliable.</p>
        </div>
        <div className="wpt-two">
          <div>
            <h3>Promise Theory is a scientific model describing how autonomous agents cooperate based on the promises they make.</h3>
            <p className="wpt-text">Unlike traditional command-and-control systems where a central brain forces actions, Promise Theory relies on agents operating independently but coordinating through explicit, verifiable commitments. This removes the &quot;single point of failure&quot; risk.</p>
            <svg className="wpt-pair" viewBox="0 0 640 300" role="img" aria-label="Agent A makes a promise to Agent B: explicit verified commitments">
              <path d="M194 126H446" stroke="#8fd7e6" strokeOpacity="0.7" strokeWidth="2.5" strokeDasharray="3 10" strokeLinecap="round" />
              <circle className="wpt-wave" cx="534" cy="126" r="88" fill="none" stroke="#8ff0ff" strokeWidth="3" />
              <circle className="wpt-agent" cx="106" cy="126" r="88" /><circle className="wpt-agent" cx="534" cy="126" r="88" />
              <text x="106" y="135" fontSize="26">Agent A</text><text x="534" y="135" fontSize="26">Agent B</text>
              <text className="wpt-soft" x="320" y="88" fontSize="20">Promise</text>
              <g className="wpt-seal"><circle cx="320" cy="126" r="21" fill="#38d5f5" /><path d="M311 126.5l6.5 6.5L330 120" fill="none" stroke="#04202b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>
              <text className="wpt-soft" x="320" y="276" fontSize="21">Explicit Verified Commitments</text>
            </svg>
          </div>
          <ul>
            {POINTS.map(({ icon, title, text }, i) => (
              <li key={title} style={{ '--i': i } as CSSProperties}>
                <span className="wpt-ico">{icon}</span>
                <div><h4>{title}</h4><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </PlayInView>
    </section>
  );
}
