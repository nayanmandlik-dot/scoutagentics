import './promise-engine.css';
import type { CSSProperties } from 'react';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';

const order = (i: number) => ({ '--i': i }) as CSSProperties;
/** Line icons that the shared icon set does not have. */
const Line = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

const FEATURES = ['Traceable decision lineage', 'Explainable AI actions', 'Compliant by default'];
const PROMISES = [
  { name: 'Drift Detection', icon: <Icon name="search" /> },
  { name: 'Reliability', icon: <Icon name="pulse" /> },
  { name: 'Governance', icon: <Line d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2" /> },
  { name: 'Autonomy', icon: <Icon name="sliders" /> },
];
const STEPS = [
  { name: 'Input', text: 'Trigger Event', icon: <Line d="M3 12h5.5M15.5 12H21M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" /> },
  { name: 'Promise Engine', text: 'Validation Layer', icon: <Icon name="shield" /> },
  { name: 'Output', text: 'Verified Action', icon: <Line d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM8.3 12.2l2.6 2.6 4.9-5.2" /> },
];
const READINGS = [['Latency', '<10ms'], ['Confidence', '99.9%'], ['Trace ID', '#8492A']];

/** "How Scout Uses Promise Theory": an event travels through the engine; meanwhile the four promise cards light up in turn. */
export default function PromiseEngine() {
  return (
    <section className="hsu" aria-labelledby="how-scout-uses">
      <PlayInView className="sc-wrap hsu-play">
        <div className="hsu-head">
          <p className="hsu-kicker">Platform architecture</p>
          <h2 id="how-scout-uses">How Scout Uses <span>Promise Theory</span></h2>
          <p className="hsu-lead">We built the <strong>AI² Integrity Layer</strong> directly on Promise Theory principles. Scout validates every AI action before it executes, ensuring compliance and safety.</p>
        </div>
        <div className="hsu-two">
          <div>
            <h3>The Promise Engine</h3>
            <p className="hsu-text">Each agent evaluates variance, reliability, and trust signals before acting. It&apos;s not just about doing the task—it&apos;s about keeping the promise of safety and accuracy.</p>
            <ul className="hsu-ticks">{FEATURES.map((text) => <li key={text}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#38d5f5" /><path d="M7.5 12.3l3 3 6-6.3" stroke="#04202b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>{text}</li>)}</ul>
            <ul className="hsu-four">{PROMISES.map((p, i) => <li key={p.name} style={order(i)}><span className="hsu-ico">{p.icon}</span><div><small>Promise</small><b>{p.name}</b></div></li>)}</ul>
          </div>
          <div className="hsu-screen">
            <em>AI²</em>
            <ol>{STEPS.map((s, i) => <li key={s.name} data-main={i === 1 || undefined} style={order(i)}><span>{s.icon}</span><b>{s.name}</b><small>{s.text}</small>{i < 2 && <i><i /></i>}</li>)}</ol>
            <dl>{READINGS.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
