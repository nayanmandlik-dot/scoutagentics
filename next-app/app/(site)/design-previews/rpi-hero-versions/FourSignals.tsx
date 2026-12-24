import './four-signals.css';
import PlayInView from '../../../../components/eis/PlayInView';
import Count from './Count';
import { Copy, FACTORS, Readings, Teal, vars } from './parts';

/** Restless little lines; each is drawn twice next to itself so that it can run on without a seam. */
const WAVES = ['0 14 12 9 24 16 36 6 48 13 60 18 72 8 84 15 96 11 108 17 120 14', '0 18 14 18 18 5 24 18 52 18 58 9 63 18 88 18 93 3 99 18 120 18', '0 20 22 20 22 8 38 8 38 20 70 20 70 12 82 12 82 20 120 20', '0 12 15 5 30 12 45 19 60 12 75 5 90 12 105 19 120 12'];
const LINES = [50, 150, 250, 350].map((y) => `M0 ${y}C110 ${y} 90 200 200 200`);

/** 2. "Transforms complex infrastructure metrics into a single, actionable number": four signals run into one score. No boxes. */
export default function FourSignals() {
  return (
    <section className="pv h2" aria-label="Version 2: Four signals, one score">
      <PlayInView className="sc-wrap pv-two pv-play">
        <Copy />
        <div>
          <div className="h2-flow">
            <ul>{FACTORS.map(({ name }, i) => <li key={name} style={vars({ '--i': i })}><p>{name}</p><svg viewBox="0 0 120 24" preserveAspectRatio="none" aria-hidden="true"><g>{[0, 120].map((x) => <polyline key={x} points={WAVES[i]} transform={`translate(${x} 0)`} />)}</g></svg></li>)}</ul>
            <svg className="h2-lines" viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden="true">{LINES.map((d, i) => <g key={d} style={vars({ '--i': i })}><path d={d} /><path className="h2-run" pathLength={100} d={d} /></g>)}</svg>
            <div className="h2-ring">
              <svg viewBox="0 0 320 320" aria-hidden="true"><Teal /><circle className="r-track" cx="160" cy="160" r="146" strokeWidth="15" /><circle className="r-fill" cx="160" cy="160" r="146" strokeWidth="15" pathLength={100} strokeDasharray="97 200" transform="rotate(-90 160 160)" /></svg>
              <div><b className="pv-num"><Count to={97} /></b><span>Your team&apos;s RI² score</span></div>
            </div>
          </div>
          <Readings />
        </div>
      </PlayInView>
    </section>
  );
}
