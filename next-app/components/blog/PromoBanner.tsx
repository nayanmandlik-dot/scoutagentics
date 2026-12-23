import DemoButton from '../ds/DemoButton';
import Icon from '../ds/Icon';
import NetworkDots from '../ds/NetworkDots';
import TrialButton from '../ds/TrialButton';

/**
 * The blog's own call to action, part of the site rather than of any post: in the article sidebar,
 * and as a wide banner under lists and articles.
 */
export default function PromoBanner({ wide = false, className = '' }: { wide?: boolean; className?: string }) {
  return (
    <aside className={`b-promo${wide ? ' b-promo-wide' : ''} ${className}`.trim()} aria-label="Try Scout">
      <NetworkDots />
      <div>
        <p className="b-promo-title">Build, Deploy &amp; Command AI Agents</p>
        <p>Explore how Scout governs enterprise AI knowledge and agents from one platform.</p>
      </div>
      <div className="b-promo-actions">
        <TrialButton className="sc-btn sc-btn-light">Explore the Platform<Icon name="arrow" /></TrialButton>
        {wide && <DemoButton className="sc-btn b-btn-outline">Book a Demo</DemoButton>}
      </div>
    </aside>
  );
}
