import type { CSSProperties } from 'react';
import Icon, { type IconName } from '../../../../components/ds/Icon';

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The live section's own words, unchanged and in the same order. */
export const CAPS: { label: string; icon: IconName }[] = [
  { label: 'Explainable AI', icon: 'bulb' },
  { label: 'Human-in-the-loop controls', icon: 'user' },
  { label: 'Policy enforcement', icon: 'clipboard' },
  { label: 'Agent traceability', icon: 'route' },
  { label: 'Enterprise-grade security', icon: 'shield' },
  { label: 'Swarm intelligence', icon: 'nodes' },
  { label: 'Built on Promise Theory', icon: 'handshake' },
];
export const Title = () => (
  <>
    <p className="sc-kicker">Why Scout</p>
    <h2>AI without governance creates risk. <span className="sc-tint">AI with governance creates trust.</span></h2>
  </>
);
export const Story = () => (
  <>
    <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>
    <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
    <a className="sc-link" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>
  </>
);
