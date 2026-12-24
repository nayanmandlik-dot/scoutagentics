import './drift.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Badge, Buttons, Form, Heading, Lead, Points, Tick } from './parts';

/** What the agent does (one line): it keeps to its promise, drifts away, is noticed, and comes back. */
const REAL = 'M0 150C50 138 90 162 140 150S230 138 280 150S370 163 420 150C500 128 560 44 650 40C740 36 770 148 860 152C910 154 950 140 1000 150S1090 160 1140 150S1230 141 1280 150S1380 156 1440 150';

/** 5. One promise as a straight line. The agent's real path drifts off, Scout notices, and it returns to the line. */
export default function Drift() {
  return (
    <section className="ph p5" aria-label="Version 5: Drift and return">
      <PlayInView className="ph-play">
        <div className="sc-wrap p5-two">
          <div className="ph-rise"><Badge /><Heading /><Lead /><Buttons /></div>
          <div className="p5-form ph-glass"><Form /></div>
        </div>
        <div className="p5-wave">
          <svg viewBox="0 0 1440 210" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="p5-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0"><stop stopColor="#38d5f5" /><stop offset="0.32" stopColor="#38d5f5" /><stop offset="0.43" stopColor="#fbc65a" /><stop offset="0.49" stopColor="#fbc65a" /><stop offset="0.58" stopColor="#38d5f5" /><stop offset="1" stopColor="#8ff0ff" /></linearGradient>
              <linearGradient id="p5-gap" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fbc65a" stopOpacity="0.32" /><stop offset="1" stopColor="#fbc65a" stopOpacity="0" /></linearGradient>
            </defs>
            <path d="M0 150H1440" stroke="#a5dbe8" strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="3 9" strokeLinecap="round" />
            <path className="p5-gap" d="M420 150C500 128 560 44 650 40C740 36 770 148 860 152Z" fill="url(#p5-gap)" />
            <path className="p5-real" d={REAL} pathLength={100} stroke="url(#p5-ink)" /><path className="p5-head" d={REAL} pathLength={100} />
            <circle className="p5-seen" cx="650" cy="40" r="13" stroke="#fbc65a" strokeWidth="2.5" />
          </svg>
          <b className="p5-a">Promise</b><b className="p5-b">Drift Detection</b><b className="p5-c"><Tick />Reliability</b>
        </div>
        <div className="sc-wrap"><Points /></div>
      </PlayInView>
    </section>
  );
}
