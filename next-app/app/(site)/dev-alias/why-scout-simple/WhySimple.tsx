import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import Wave from './Wave';
import './simple.css';

/** The live section's own words, unchanged and in the same order. */
const CAPS = ['Explainable AI', 'Human-in-the-loop controls', 'Policy enforcement', 'Agent traceability', 'Enterprise-grade security', 'Swarm intelligence', 'Built on Promise Theory'];

export default function WhySimple() {
  return (
    <section className="sc-sec ws">
      <PlayInView className="sc-wrap ws-top">
        <div>
          <p className="sc-kicker">Why Scout</p>
          <h2>AI without governance creates risk. <span className="sc-tint">AI with governance creates trust.</span></h2>
        </div>
        <div>
          <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>
          <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
          <a className="sc-link" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>
        </div>
      </PlayInView>
      <Wave />
      <PlayInView className="sc-wrap ws-caps">
        <h3>Key capabilities</h3>
        <ul>{CAPS.map((c, i) => <li key={c} style={{ '--i': i + 1 } as CSSProperties}><Icon name="check" />{c}</li>)}</ul>
      </PlayInView>
    </section>
  );
}
