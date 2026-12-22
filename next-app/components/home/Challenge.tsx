import type { CSSProperties } from 'react';
import { risks } from '../../data/home';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';

const ADOPTION = 'M0 510C420 495 760 370 1360 60';

/** The headline as a picture: adoption climbs, governance trails, and the risks sit in the gap. An illustration, not data. */
export default function Challenge() {
  return (
    <section className="sc-sec h-risk">
      <div className="sc-wrap">
        <div className="h-gap">
          <div className="h-gap-copy" data-reveal="">
            <p className="sc-kicker">The AI challenge</p>
            <h2>AI Adoption Is Accelerating. <br />AI Governance Must Keep Pace.</h2>
            <p className="sc-lead">Organizations are rapidly deploying AI across every department — but many lack the visibility, standards, and oversight needed to manage AI at scale. Without governance, organizations face:</p>
          </div>
          <PlayInView className="h-gap-play">
            <div className="h-gap-chart" aria-hidden="true">
              <svg viewBox="0 0 1360 560" preserveAspectRatio="none" fill="none">
                <defs><linearGradient id="h-gap-fade" x1="0" x2="1"><stop offset=".2" stopColor="#fbbf24" stopOpacity="0" /><stop offset="1" stopColor="#fbbf24" stopOpacity=".3" /></linearGradient></defs>
                <path className="h-gap-fill" d={`${ADOPTION}V460C900 490 500 510 0 520Z`} fill="url(#h-gap-fade)" />
                <path className="h-gap-line h-gap-governance" pathLength="100" d="M0 520C500 510 900 490 1360 460" />
                <path className="h-gap-line h-gap-adoption" pathLength="100" d={ADOPTION} />
                <path className="h-gap-spark" pathLength="100" d={ADOPTION} />
              </svg>
              <b>AI adoption</b><b>AI governance</b>
            </div>
            <ul className="h-risks">
              {risks.map((r, i) => <li key={r.label} style={{ '--i': i } as CSSProperties}><Icon name={r.icon} />{r.label}</li>)}
            </ul>
          </PlayInView>
        </div>
        <p className="h-risk-foot" data-reveal="">Scout helps organizations scale AI responsibly by putting <strong>governance at the center of every solution.</strong></p>
      </div>
    </section>
  );
}
