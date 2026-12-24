import type { CSSProperties } from 'react';
import Icon, { type IconName } from '../../../../components/ds/Icon';

/** The five steps of Scout EIS, in the order and with the claims used on /feature/eis.html. */
export const STEPS: { title: string; icon: IconName; text: string; short: string; without: string; governed: string }[] = [
  { title: 'Signal Ingestion', icon: 'layers', text: 'Telemetry from network, apps, cloud, logs, metrics and traces is captured and normalized in one place.', short: 'Every source captured and normalized in one place.', without: 'Thousands of disconnected alerts', governed: 'Every signal captured and normalized' },
  { title: 'AI Correlation Engine', icon: 'nodes', text: 'Dependency mapping and topology group related events, and show how a failure cascades.', short: 'Related events grouped by dependency and topology.', without: 'Symptoms, but not the cause', governed: 'Related events become one incident' },
  { title: 'Impact Analysis', icon: 'target', text: 'Technical events are mapped to business services, so the blast radius is known in real time.', short: 'Affected services and users known in real time.', without: 'No view of who is affected', governed: 'Affected services and users are clear' },
  { title: 'Predictive Intelligence', icon: 'pulse', text: 'Models compare past patterns with current trends and forecast incidents 15–30 minutes ahead.', short: 'Likely incidents forecast 15–30 minutes ahead.', without: 'Issues found after the impact', governed: 'Time to act before the impact' },
  { title: 'Intelligent Prioritization', icon: 'sliders', text: 'Incidents are ranked by severity, impact and risk score, then routed to the right team.', short: 'Ranked by severity, impact and risk, then routed.', without: 'Constant firefighting', governed: 'The right team on what matters most' },
];

/** What Scout's governance framework adds to every step (from /promise-theory.html and the homepage). */
export const GOVERNANCE: { label: string; icon: IconName }[] = [
  { label: 'Explainable AI actions', icon: 'bulb' },
  { label: 'Traceable decision lineage', icon: 'route' },
  { label: 'Confidence scored before action', icon: 'gauge' },
  { label: 'Human-in-the-loop controls', icon: 'user' },
];

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Repeatable "random" number from 0 to 1, so the server and the browser draw the same picture. */
export const noise = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return Math.round((x - Math.floor(x)) * 1000) / 1000; };

export function Heading() {
  return <h2>AI without governance <span className="wo-risk">creates risk.</span> <br />AI with governance <span className="sc-tint">creates trust.</span></h2>;
}
export const Lead = () => <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>;
export const More = () => <a className="sc-link" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>;
