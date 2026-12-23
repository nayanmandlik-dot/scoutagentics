import './score-hero.css';
import PlayInView from '../eis/PlayInView';
import Count from './Count';

const SCORE = 97;
const POINTS = ['Single metric for all stakeholders', 'Real-time visibility into system health', 'Predict and prevent incidents before they occur'];
const READINGS = [[String(SCORE), 'RI² Score'], ['99.9%', 'Uptime'], ['15min', 'Avg MTTR']];

/** RI² page, first section: the ring fills while the number counts up; then a light keeps travelling round it. */
export default function ScoreHero() {
  return (
    <section className="rih">
      <PlayInView className="sc-wrap rih-two rih-play">
        <div>
          <div className="rih-badge"><h1>Core Feature - Reliability Intelligence Index</h1></div>
          <h2>Reliability <span>Intelligence Index</span></h2>
          <p className="rih-text">A unified, real-time reliability score that transforms complex infrastructure metrics into a single, actionable number. <strong>Make faster decisions, prevent incidents,</strong> and prove the value of your reliability investments.</p>
          <ul>
            {POINTS.map((text) => (
              <li key={text}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#38d5f5" /><path d="M7.5 12.3l3 3 6-6.3" stroke="#04202b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>{text}</li>
            ))}
          </ul>
        </div>
        <div className="rih-box">
          <p className="rih-team">Your team&apos;s RI² score</p>
          <div className="rih-ring">
            <svg viewBox="0 0 320 320" aria-hidden="true">
              <defs><linearGradient id="rih-teal" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#1aa3c4" /><stop offset="1" stopColor="#6fe9ff" /></linearGradient></defs>
              <circle className="rih-marks" cx="160" cy="160" r="152" pathLength={300} />
              <circle className="rih-track" cx="160" cy="160" r="126" />
              <circle className="rih-fill" cx="160" cy="160" r="126" pathLength={100} strokeDasharray={`${SCORE} 200`} transform="rotate(-90 160 160)" />
              <g className="rih-light"><circle cx="160" cy="34" r="5" fill="#f2feff" /></g>
            </svg>
            <div><b><Count to={SCORE} /></b><span>RI² score</span></div>
          </div>
          <dl>{READINGS.map(([value, name]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        </div>
      </PlayInView>
    </section>
  );
}
