import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The page's own words. */
export const Title = () => (<><p className="sc-kicker">Scientific foundation</p><h2>What is <span>Promise Theory?</span></h2><p className="sc-lead">A scientific framework designed to make autonomous systems reliable.</p></>);
export const Statement = () => (<><h3>Promise Theory is a scientific model describing how autonomous agents cooperate based on the promises they make.</h3><p className="pv-text">Unlike traditional command-and-control systems where a central brain forces actions, Promise Theory relies on agents operating independently but coordinating through explicit, verifiable commitments. This removes the &quot;single point of failure&quot; risk.</p></>);
export const COMMITMENTS = 'Explicit Verified Commitments';
const Scales = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v16M7.5 20h9M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" /></svg>;
const Chain = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 13.5a4.6 4.6 0 0 0 6.9.5l2.8-2.8a4.6 4.6 0 0 0-6.5-6.5L11.6 6.3M14 10.5a4.6 4.6 0 0 0-6.9-.5l-2.8 2.8a4.6 4.6 0 0 0 6.5 6.5l1.6-1.6" /></svg>;
export const POINTS = [
  { icon: <Chain />, title: 'Reliability via Commitments', text: "Agents don't just 'try'—they make verifiable promises about outcomes, creating a chain of accountability." },
  { icon: <Scales />, title: 'Predictable Behavior', text: 'By modeling cooperation as promises, system behavior becomes deterministic rather than probabilistic.' },
  { icon: <Icon name="eye" />, title: 'Outcome Governance', text: 'Every decision is measured against the initial promise, allowing for instant drift detection and correction.' },
];
