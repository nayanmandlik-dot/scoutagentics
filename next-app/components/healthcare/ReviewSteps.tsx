import type { CSSProperties } from 'react';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';
import './review-steps.css';

const STEPS = [
  { icon: 'layers', text: 'Agent works from supplied or connected information' },
  { icon: 'alert', text: 'Missing or uncertain details are flagged' },
  { icon: 'clipboard', text: 'Output stays a draft, summary, or recommendation' },
  { icon: 'check', text: 'A clinician or billing professional makes the final decision' },
] as const;

/** Healthcare page, governance section: the review card, with a light that moves through its rows and ends at the tick. */
export default function ReviewSteps() {
  return (
    <PlayInView className="hc-flow-card hcr">
      <h3 className="hc-flow-label">How output moves through review</h3>
      <ol className="hc-flow-steps">
        {STEPS.map(({ icon, text }, i) => (
          <li key={text} className="hc-flow-step" tabIndex={0} style={{ '--n': i } as CSSProperties}>
            <span className="hcr-light" aria-hidden="true" />
            <span className="hc-flow-num" aria-hidden="true">{i + 1}</span>
            <span className="hc-flow-text">{text}</span>
            <span className="hcr-icon" aria-hidden="true"><Icon name={icon} /></span>
          </li>
        ))}
      </ol>
    </PlayInView>
  );
}
