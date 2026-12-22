import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import { shifts } from './shifts';
import './gate.css';

const step = (i: number) => ({ '--i': i }) as CSSProperties;

/** Small knots that replace the long tangled threads of "Why Scout" on narrow screens. */
const KNOTS = [
  'M0 20C30 20 34 2 52 4S66 36 48 36S44 6 70 8S92 20 120 20',
  'M0 20C18 20 22 36 40 34S52 4 66 6S62 36 84 34S100 20 120 20',
  'M0 20C24 20 40 38 58 34S62 2 44 5S52 30 78 32S98 20 120 20',
];

/** Five tangled risks enter the governance gate and leave it as five straight lines to an outcome. */
export default function WhyScoutGate() {
  return (
    <section className="sc-sec h-why">
      <div className="sc-wrap">
        <div data-reveal="">
          <p className="sc-kicker">Why Scout</p>
          <h2 className="h-why-halves">
            <span>AI without governance <em className="h-why-risk">creates risk.</em></span>{' '}
            <span>AI with governance <em className="sc-tint">creates trust.</em></span>
          </h2>
        </div>
        <PlayInView className="h-shift">
          <ul>
            {shifts.map((s, i) => (
              <li key={s.risk} data-reveal="" style={step(i)}>
                <div className="h-shift-text"><strong>{s.risk}</strong><span>{s.riskText}</span></div>
                <span className="sc-chip h-shift-bad"><Icon name={s.riskIcon} /></span>
                <span className="h-shift-tangle" aria-hidden="true">
                  <svg className="h-shift-wide" viewBox="0 0 280 88" preserveAspectRatio="none" fill="none">
                    {s.stray && <path className="h-shift-stray" d={s.stray} />}
                    <path d={s.path} />
                    <path className="h-shift-run" pathLength="100" d={s.path} />
                  </svg>
                  <svg className="h-shift-narrow" viewBox="0 0 120 40" preserveAspectRatio="none" fill="none">
                    <path d={KNOTS[i % KNOTS.length]} />
                    <path className="h-shift-run" pathLength="100" d={KNOTS[i % KNOTS.length]} />
                  </svg>
                </span>
                <span className="h-sr">With governance:</span>
                <i className="h-shift-line" aria-hidden="true" />
                <span className="sc-chip h-shift-good"><Icon name={s.trustIcon} /></span>
                <div className="h-shift-text"><strong>{s.trust}</strong><span>{s.proof}</span></div>
              </li>
            ))}
          </ul>
          <div className="h-gate">
            <img src="/Images/Scout-footer.webp" alt="Scout" width={378} height={125} loading="lazy" />
            <strong>Governance framework</strong>
            <span>Built on Promise Theory</span>
            <span>Swarm intelligence</span>
          </div>
        </PlayInView>
        <div className="h-why-halves h-why-foot" data-reveal="">
          <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>
          <div>
            <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
            <a className="sc-link" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
