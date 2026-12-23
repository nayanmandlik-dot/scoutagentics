import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The page's own words, and the words inside its current picture. */
export const Title = () => (<><p className="sc-kicker">Platform architecture</p><h2>How Scout Uses <span>Promise Theory</span></h2><p className="sc-lead">We built the <b>AI² Integrity Layer</b> directly on Promise Theory principles. Scout validates every AI action before it executes, ensuring compliance and safety.</p></>);
export const Engine = () => (<><h3>The Promise Engine</h3><p className="pv-text">Each agent evaluates variance, reliability, and trust signals before acting. It&apos;s not just about doing the task—it&apos;s about keeping the promise of safety and accuracy.</p></>);
export const Ticks = () => <ul className="pv-ticks">{['Traceable decision lineage', 'Explainable AI actions', 'Compliant by default'].map((t) => <li key={t}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#38d5f5" /><path d="M7.5 12.3l3 3 6-6.3" stroke="#04202b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>{t}</li>)}</ul>;
export const Stats = () => <dl className="pv-stats">{[['Latency', '<10ms'], ['Confidence', '99.9%'], ['Trace ID', '#8492A']].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;
export const Glyph = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
export const PROMISES = [
  { name: 'Drift Detection', icon: <Icon name="search" /> },
  { name: 'Reliability', icon: <Icon name="pulse" /> },
  { name: 'Governance', icon: <Glyph d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2" /> },
  { name: 'Autonomy', icon: <Icon name="sliders" /> },
];
export const STEPS = [
  { name: 'Input', text: 'Trigger Event', icon: <Glyph d="M3 12h5.5M15.5 12H21M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" /> },
  { name: 'Promise Engine', text: 'Validation Layer', icon: <Icon name="shield" /> },
  { name: 'Output', text: 'Verified Action', icon: <Glyph d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM8.3 12.2l2.6 2.6 4.9-5.2" /> },
];
