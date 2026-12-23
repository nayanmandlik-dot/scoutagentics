import './your-card.css';
import PlayInView from '../../../../components/eis/PlayInView';
import Count from './Count';
import { Copy, Readings, Teal } from './parts';

/** 1. The page's own layout and score card. The ring fills while the number counts up; then a light keeps travelling: the score is live. */
export default function YourCard() {
  return (
    <section className="pv h1" aria-label="Version 1: Your score card, alive">
      <PlayInView className="sc-wrap pv-two pv-play">
        <Copy />
        <div className="h1-box">
          <p>Your team&apos;s RI² score</p>
          <div className="h1-ring">
            <svg viewBox="0 0 320 320" aria-hidden="true"><Teal /><circle className="h1-marks" cx="160" cy="160" r="152" pathLength={300} /><circle className="r-track" cx="160" cy="160" r="126" strokeWidth="16" /><circle className="r-fill" cx="160" cy="160" r="126" strokeWidth="16" pathLength={100} strokeDasharray="97 200" transform="rotate(-90 160 160)" /><g className="h1-light"><circle cx="160" cy="34" r="5" fill="#f2feff" /></g></svg>
            <div><b className="pv-num"><Count to={97} /></b><span>RI² score</span></div>
          </div>
          <Readings all />
        </div>
      </PlayInView>
    </section>
  );
}
