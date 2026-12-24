import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import './plain.css';

/** The live section's own words, unchanged and in the same order. */
const CAPS = ['Explainable AI', 'Human-in-the-loop controls', 'Policy enforcement', 'Agent traceability', 'Enterprise-grade security', 'Swarm intelligence', 'Built on Promise Theory'];

export default function WhyPlain() {
  return (
    <section className="sc-sec wp">
      <PlayInView className="sc-wrap wp-grid">
        <div className="wp-copy">
          <p className="sc-kicker">Why Scout</p>
          <h2>AI without governance creates risk. <span className="sc-tint">AI with governance creates trust.</span></h2>
          <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>
          <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
          <a className="sc-link" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>
        </div>
        <div className="wp-caps">
          <h3>Key capabilities</h3>
          <ul>{CAPS.map((c, i) => <li key={c} style={{ '--i': i } as CSSProperties}><span>{c}</span></li>)}</ul>
        </div>
      </PlayInView>
    </section>
  );
}
