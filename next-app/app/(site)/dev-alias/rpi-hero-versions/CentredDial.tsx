import './centred-dial.css';
import PlayInView from '../../../../components/eis/PlayInView';
import Count from './Count';
import { Badge, Teal, Text, Ticks } from './parts';

const MARKS = Array.from({ length: 51 }, (_, i) => i);

/** 4. Everything centred; below the words one wide dial from 0 to 100. */
export default function CentredDial() {
  return (
    <section className="pv h4" aria-label="Version 4: Centred dial">
      <PlayInView className="sc-wrap pv-play">
        <div className="h4-top"><Badge /><h1>Reliability <span>Intelligence Index</span></h1><Text /><Ticks /></div>
        <div className="h4-dial">
          <p><b>99.9%</b><span>Uptime</span></p>
          <div>
            <svg viewBox="0 0 800 420" aria-hidden="true"><Teal />
              {MARKS.map((i) => <path key={i} className="h4-mark" data-big={i % 10 === 0 || undefined} d={`M22 400H${i % 10 === 0 ? 46 : 36}`} transform={`rotate(${i * 3.6} 400 400)`} />)}
              <path className="r-track" d="M80 400A320 320 0 0 1 720 400" strokeWidth="22" strokeLinecap="round" /><path className="r-fill" d="M80 400A320 320 0 0 1 720 400" strokeWidth="22" pathLength={100} strokeDasharray="97 200" />
              <g className="h4-hand"><path d="M112 400H150" /></g>
            </svg>
            <div><b className="pv-num"><Count to={97} /></b><span>Your team&apos;s RI² score</span></div>
            <i>0</i><i>100</i>
          </div>
          <p><b>15min</b><span>Avg MTTR</span></p>
        </div>
      </PlayInView>
    </section>
  );
}
