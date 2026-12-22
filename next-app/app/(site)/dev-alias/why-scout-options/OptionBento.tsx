import type { ReactNode } from 'react';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import { GOVERNANCE, Heading, Lead, More, STEPS, noise, vars } from './content';

/** Volumes shown at the top of the Event Intelligence page. */
const SOURCES = [['Network events', '3,247'], ['Application logs', '1,892'], ['Infrastructure metrics', '5,124']];
const Ingestion = () => (
  <div className="wo-lanes">
    {SOURCES.map(([name, rate], r) => (
      <div key={name}><span>{name}</span><i aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <b key={i} style={vars({ '--x': `${i * 11 + noise(i + r * 9) * 8}%`, '--d': `${noise(i + r * 20) * -3}s` })} />)}</i><span>{rate}/min</span></div>
    ))}
  </div>
);

const NODES = [[250, 50], [120, 120], [385, 110], [56, 250], [190, 240], [320, 235], [456, 255], [110, 390], [250, 375], [390, 390]];
const EDGES = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [4, 8], [5, 8], [6, 9], [5, 9]];
const HOT = [2, 5, 8, 9]; // the failure's path; node 2 is the cause
const Topology = () => (
  <svg viewBox="16 20 484 400" fill="none" aria-hidden="true">
    {EDGES.map(([a, b]) => { const hot = HOT.includes(a) && HOT.includes(b); return <path key={`${a}-${b}`} className={hot ? 'wo-dash' : undefined} d={`M${NODES[a]}L${NODES[b]}`} stroke={hot ? '#38d5f5' : 'rgba(148,163,184,.4)'} strokeWidth={hot ? 2.5 : 1.5} />; })}
    {NODES.map(([x, y], i) => <rect key={i} x={x - 16} y={y - 16} width="32" height="32" rx="9" fill={i === 2 ? '#fbbf24' : HOT.includes(i) ? '#38d5f5' : '#21414f'} />)}
    <path d="M385 102v9M385 117h.01" stroke="#04202b" strokeWidth="3" strokeLinecap="round" /><text x="410" y="115">Root cause</text>
  </svg>
);
const Blast = () => <div className="wo-blast"><span>Revenue</span><div><span>Users</span><div><span>Service</span></div></div></div>;
const Forecast = () => (
  <svg viewBox="0 0 280 150" fill="none" aria-hidden="true">
    <path d="M0 40H280" stroke="#fbbf24" strokeDasharray="3 6" /><path d="M0 120C20 118 30 104 48 108S76 124 94 112 122 92 144 96" stroke="#38d5f5" strokeWidth="2.5" />
    <path className="wo-dash" d="M144 96C180 92 206 66 268 24" stroke="#38d5f5" strokeWidth="2.5" /><path d="M144 20V142" stroke="rgba(148,163,184,.5)" /><text x="136" y="140" textAnchor="end">Now</text><text x="154" y="140">15–30 min</text>
  </svg>
);
const Queue = () => (
  <div className="wo-queue">
    {[['High', 'Severity, impact and risk all high', 94], ['Medium', 'Limited impact, rising risk', 58], ['Low', 'No users affected', 22]].map(([level, why, score]) => (
      <div key={level}><strong>{level}</strong><span>{why}</span><i aria-hidden="true"><b style={{ width: `${score}%` }} /></i></div>
    ))}
  </div>
);

function Tile({ step, className, children }: { step: number; className: string; children: ReactNode }) {
  const s = STEPS[step];
  return <li className={`wo-tile ${className}`}><div className="wo-tile-pic">{children}</div><div><p className="wo-step">Step {step + 1}</p><h3>{s.title}</h3><p>{s.text}</p></div></li>;
}

/** Option 3. A bento grid where every tile is a small working view of that step. */
export default function OptionBento() {
  return (
    <section className="sc-sec wo-3">
      <PlayInView className="sc-wrap wo-3-grid">
        <div className="wo-3-head"><p className="sc-kicker">Why Scout</p><Heading /><Lead /><More /></div>
        <ol>
          <Tile step={0} className="wo-t1"><Ingestion /></Tile>
          <Tile step={1} className="wo-t2"><Topology /></Tile>
          <Tile step={2} className="wo-t3"><Blast /></Tile>
          <Tile step={3} className="wo-t4"><Forecast /></Tile>
          <Tile step={4} className="wo-t5"><Queue /></Tile>
        </ol>
        <div className="wo-3-gov"><h3>Governance on every step</h3><ul>{GOVERNANCE.map((g) => <li key={g.label}><Icon name={g.icon} />{g.label}</li>)}</ul></div>
      </PlayInView>
    </section>
  );
}
