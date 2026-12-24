import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import { Heading, Lead, More, STEPS, noise, vars } from './content';

const AMBER = '#fbbf24', TEAL = '#38d5f5', BASE = 190;
function Bars({ bars }: { bars: { x: number; h: number; c: string; o?: number; w?: number }[] }) {
  return <>{bars.map((b, i) => <rect key={i} className="wo-bar" x={b.x} y={BASE - b.h} width={b.w ?? 5} height={b.h} rx="2" fill={b.c} opacity={b.o ?? 1} style={vars({ '--d': `${noise(i + b.x) * 2.4}s` })} />)}</>;
}
const raw = Array.from({ length: 27 }, (_, i) => ({ x: 6 + i * 9.8, h: 18 + noise(i + 3) * 138, c: AMBER, o: 0.45 + noise(i + 30) * 0.55 }));
const grouped = Array.from({ length: 24 }, (_, i) => ({ x: 14 + i * 7.6 + Math.floor(i / 6) * 22, h: 40 + Math.sin(((i % 6) + 0.5) / 6 * Math.PI) * [96, 58, 74, 40][Math.floor(i / 6)], c: i < 6 ? TEAL : AMBER, o: i < 6 ? 1 : 0.55 }));
const impact = Array.from({ length: 6 }, (_, i) => ({ x: 26 + i * 9, h: 44 + Math.sin(((i + 0.5) / 6) * Math.PI) * 96, c: TEAL }));
const past = Array.from({ length: 13 }, (_, i) => ({ x: 10 + i * 9.8, h: 26 + i * 3.2 + noise(i + 50) * 20, c: TEAL, o: 0.6 }));
const ranked = [150, 112, 82, 54, 30].map((h, i) => ({ x: 22 + i * 47, h, w: 34, c: TEAL, o: 1 - i * 0.18 }));

const PICTURES = [
  <Bars key="1" bars={raw} />,
  <g key="2"><Bars bars={grouped} />{[0, 1, 2, 3].map((g) => <path key={g} d={`M${13 + g * 67.6} 200v5h45v-5`} stroke={g ? AMBER : TEAL} opacity={g ? 0.6 : 1} />)}</g>,
  <g key="3">
    <Bars bars={impact} />
    {['Services', 'Users', 'Revenue'].map((t, i) => <g key={t}><path className="wo-dash" d={`M84 100C112 100 112 ${48 + i * 52} 142 ${48 + i * 52}`} stroke={TEAL} /><rect x="142" y={31 + i * 52} width="106" height="34" rx="10" fill="#0f4a5e" /><text x="195" y={53 + i * 52} textAnchor="middle">{t}</text></g>)}
  </g>,
  <g key="4">
    <Bars bars={past} />
    <path className="wo-dash" d="M138 122C176 112 206 84 252 34" stroke={TEAL} strokeWidth="2.5" />
    <path d="M196 34V190" stroke={AMBER} strokeDasharray="3 5" /><text x="188" y="30" textAnchor="middle">15–30 min ahead</text>
  </g>,
  <g key="5"><Bars bars={ranked} /><text x="39" y="30" textAnchor="middle" className="wo-first">First</text></g>,
];

/** Option 2. A horizontal timeline: one strip of event data, reshaped at each step. */
export default function OptionStrip() {
  return (
    <section className="sc-sec wo-2">
      <PlayInView className="sc-wrap">
        <p className="sc-kicker">Why Scout</p>
        <div className="wo-2-head"><Heading /><div><Lead /><More /></div></div>
        <ol className="wo-2-strip">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <div className="wo-2-pic"><svg viewBox="0 0 272 212" fill="none" aria-hidden="true">{PICTURES[i]}</svg></div>
              <div className="wo-2-text">
                <p className="wo-step">Step {i + 1}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="wo-from"><Icon name="alert" /><span><span className="h-sr">Without governance: </span>{s.without}</span></p>
                <p className="wo-to"><Icon name="check" /><span><span className="h-sr">With governance: </span>{s.governed}</span></p>
              </div>
            </li>
          ))}
        </ol>
      </PlayInView>
    </section>
  );
}
