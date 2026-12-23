import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The page's own words. */
export const Title = () => (<><p className="sc-kicker">ISO 42001 compliant</p><h2>AI² Model + <span>ISO Alignment</span></h2><p className="sc-lead">Our governance model isn&apos;t an afterthought. It&apos;s baked into the core of the Promise Engine, aligning with ISO 42001 AI management standards for total traceability.</p></>);
export const Design = () => (<><h3 className="pv-sub">Governed by Design</h3><p className="pv-say">Every promise the engine makes is logged, lineage-tracked, and mapped to ISO 42001 controls — so compliance teams can trace exactly why an agent acted, not just that it did.</p></>);

const Line = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
export const POINTS = [
  { icon: <Line d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />, title: 'Metadata Lineage', text: 'Full history of every data point used to make a promise.' },
  { icon: <Line d="M10 13.5a4.6 4.6 0 0 0 6.9.5l2.8-2.8a4.6 4.6 0 0 0-6.5-6.5L11.6 6.3M14 10.5a4.6 4.6 0 0 0-6.9-.5l-2.8 2.8a4.6 4.6 0 0 0 6.5 6.5l1.6-1.6" />, title: 'Traceability Guarantees', text: 'Map any outcome back to the specific agent logic and policy version.' },
  { icon: <Icon name="search" />, title: 'Confidence Indicators', text: 'Real-time scoring of agent certainty before execution.' },
];

/** The lines of the page's scout-engine.log picture. `group` is the point that each line proves. */
export const LOG = [
  { tag: 'INFO', name: 'Promise Context', value: 'Initializing', note: '', group: 0 },
  { tag: 'INFO', name: 'Drift_Check', value: 'PASSED', note: '(0.02% variance)', group: 2 },
  { tag: 'INFO', name: 'Policy_Guardrails', value: 'ACTIVE', note: '', group: 1 },
  { tag: 'WARN', name: 'Confidence Score', value: '94%', note: '(Threshold: 90%)', group: 2 },
  { tag: 'INFO', name: 'Action Authorized', value: 'scale_service_up', note: '', group: 1 },
  { tag: 'AUDIT', name: 'Hash', value: 'recorded to immutable ledger', note: '', group: 0 },
];
