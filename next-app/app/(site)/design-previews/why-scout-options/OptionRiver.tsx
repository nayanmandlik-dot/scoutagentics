import PlayInView from '../../../../components/eis/PlayInView';
import { Heading, Lead, More, STEPS, noise } from './content';

/** Fourteen event strands. Each list is where the strands gather (0 to 100 across) at that step. */
const STRANDS = Array.from({ length: 14 }, (_, i) => {
  const wild = (k: number) => 4 + noise(i * 7 + k) * 92;
  const four = [16, 39, 62, 85][i % 4] + (noise(i + 40) - 0.5) * 7;
  const two = [32, 68][i % 2] + (noise(i + 60) - 0.5) * 4;
  return [wild(1), wild(2), four, two, 50 + (noise(i + 80) - 0.5) * 3, 50 + (noise(i + 90) - 0.5) * 2];
});
const LEVELS = [0, 100, 300, 500, 700, 1000];
const strand = (xs: number[], w: number) => xs.slice(1).reduce((d, x, k) => {
  const mid = (LEVELS[k] + LEVELS[k + 1]) / 2, a = (xs[k] * w) / 100, b = (x * w) / 100;
  return `${d}C${a.toFixed(1)} ${mid} ${b.toFixed(1)} ${mid} ${b.toFixed(1)} ${LEVELS[k + 1]}`;
}, `M${((xs[0] * w) / 100).toFixed(1)} 0`);

function River({ id, width }: { id: string; width: number }) {
  return (
    <svg className={`wo-river-${id}`} viewBox={`0 0 ${width} 1000`} preserveAspectRatio="none" fill="none" aria-hidden="true">
      <linearGradient id={`river-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
        <stop stopColor="#fbbf24" /><stop offset=".22" stopColor="#fbbf24" /><stop offset=".5" stopColor="#38d5f5" /><stop offset="1" stopColor="#38d5f5" />
      </linearGradient>
      <g stroke={`url(#river-${id})`}>
        {STRANDS.map((xs, i) => <path key={i} d={strand(xs, width)} />)}
        {STRANDS.map((xs, i) => i % 2 === 0 && <path key={i} className="wo-river-run" pathLength="100" d={strand(xs, width)} style={{ animationDuration: `${6 + noise(i) * 4}s`, animationDelay: `${noise(i + 9) * 5}s` }} />)}
      </g>
    </svg>
  );
}

/** Option 1. Step by step, top to bottom: many raw events narrow to a single governed action. */
export default function OptionRiver() {
  return (
    <section className="sc-sec wo-1">
      <PlayInView className="sc-wrap wo-1-grid">
        <div className="wo-1-head">
          <p className="sc-kicker">Why Scout</p>
          <Heading />
          <Lead />
          <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
          <More />
        </div>
        <div className="wo-1-flow">
          <p className="wo-1-end wo-risk">Raw events, no governance</p>
          <div className="wo-1-body">
            <div className="wo-1-river"><River id="wide" width={240} /><River id="slim" width={56} /></div>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.title}><p className="wo-step">Step {i + 1}</p><h3>{s.title}</h3><p>{s.text}</p></li>
              ))}
            </ol>
          </div>
          <p className="wo-1-end sc-tint">One governed action</p>
        </div>
      </PlayInView>
    </section>
  );
}
