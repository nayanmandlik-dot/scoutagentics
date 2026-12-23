import './iso-alignment.css';
import type { CSSProperties } from 'react';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';

const vars = (o: Record<string, number>) => o as CSSProperties;
/** Line icons that the shared icon set does not have. */
const Line = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const POINTS = [
  { icon: <Line d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />, title: 'Metadata Lineage', text: 'Full history of every data point used to make a promise.' },
  { icon: <Line d="M10 13.5a4.6 4.6 0 0 0 6.9.5l2.8-2.8a4.6 4.6 0 0 0-6.5-6.5L11.6 6.3M14 10.5a4.6 4.6 0 0 0-6.9-.5l-2.8 2.8a4.6 4.6 0 0 0 6.5 6.5l1.6-1.6" />, title: 'Traceability Guarantees', text: 'Map any outcome back to the specific agent logic and policy version.' },
  { icon: <Icon name="search" />, title: 'Confidence Indicators', text: 'Real-time scoring of agent certainty before execution.' },
];

/** The lines of scout-engine.log. `group` is the number of the card (0, 1 or 2) that lights up together with the line. */
const LOG = [
  { tag: 'INFO', name: 'Promise Context', value: 'Initializing', note: '', group: 0 },
  { tag: 'INFO', name: 'Drift_Check', value: 'PASSED', note: '(0.02% variance)', group: 2 },
  { tag: 'INFO', name: 'Policy_Guardrails', value: 'ACTIVE', note: '', group: 1 },
  { tag: 'WARN', name: 'Confidence Score', value: '94%', note: '(Threshold: 90%)', group: 2 },
  { tag: 'INFO', name: 'Action Authorized', value: 'scale_service_up', note: '', group: 1 },
  { tag: 'AUDIT', name: 'Hash', value: 'recorded to immutable ledger', note: '', group: 0 },
];

/** "AI² Model + ISO Alignment": the log writes itself; then each card lights up together with its log lines. */
export default function IsoAlignment() {
  return (
    <section className="aia" aria-labelledby="iso-alignment">
      <PlayInView className="sc-wrap aia-play">
        <div className="aia-head">
          <p className="aia-kicker">ISO 42001 compliant</p>
          <h2 id="iso-alignment">AI² Model + <span>ISO Alignment</span></h2>
          <p className="aia-lead">Our governance model isn&apos;t an afterthought. It&apos;s baked into the core of the Promise Engine, aligning with ISO 42001 AI management standards for total traceability.</p>
        </div>
        <div className="aia-two">
          <div className="aia-log">
            <p><i /><i /><i /><span>scout-engine.log</span></p>
            <ol>
              {LOG.map(({ tag, name, value, note, group }, i) => (
                <li key={name} data-tag={tag} style={vars({ '--i': i, '--g': group })}>
                  <b>[{tag}]</b><span>{i === 0 ? 'Initializing Promise Context...' : <>{name}: <em>{value}</em>{note && ` ${note}`}{i === LOG.length - 1 && '.'}</>}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3>Governed by Design</h3>
            <p className="aia-text">Every promise the engine makes is logged, lineage-tracked, and mapped to ISO 42001 controls — so compliance teams can trace exactly why an agent acted, not just that it did.</p>
            <ul>
              {POINTS.map(({ icon, title, text }, i) => (
                <li key={title} style={vars({ '--g': i })}>
                  <span className="aia-ico">{icon}</span>
                  <div><h4>{title}</h4><p>{text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
