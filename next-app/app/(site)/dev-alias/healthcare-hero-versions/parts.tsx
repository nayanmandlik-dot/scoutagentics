import type { CSSProperties, ReactNode } from 'react';
import DemoButton from '../../../../components/ds/DemoButton';
import Icon from '../../../../components/ds/Icon';

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The healthcare page's own words, unchanged. */
export const NOTE = 'Every output is reviewed by a qualified professional';
export const AGENTS: { name: string; does: string; color: string; art: ReactNode }[] = [
  { name: 'AIScriber', does: 'Clinical documentation', color: '#a9b4ff', art: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></> },
  { name: 'Aria', does: 'Clinical data questions', color: '#38d5f5', art: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></> },
  { name: 'Wound Assessment Assistant', does: 'Structured wound documentation', color: '#5ee6cf', art: <><path d="M3 8h4l2-3h6l2 3h4v11H3z" /><circle cx="12" cy="13" r="3.4" /></> },
  { name: 'Denial Management Agent', does: 'Denied-claim review', color: '#fbbf24', art: <path d="M6 20v-6M12 20V5M18 20v-9" /> },
];

export function Copy() {
  return (
    <div className="hv-copy">
      <h1><i aria-hidden="true" />Healthcare AI Agents</h1>
      <h2>Healthcare AI Agents <span>Built for Human Oversight</span></h2>
      <h3>Support clinical and revenue workflows with governed AI</h3>
      <p>Healthcare teams need more time for patient care, clearer access to clinical data, and more structured administrative work. Scout&apos;s suite covers four workflows, and each agent produces a first pass while <strong>clinicians and billing staff make final decisions.</strong></p>
      <div className="hv-btns">
        <DemoButton>Schedule a Healthcare AI Demo<Icon name="arrow" /></DemoButton>
        <a className="sc-btn sc-btn-quiet" href="/Solutions/healthcare-ai-agent.html#healthcare-agents">Explore the Four Agents</a>
      </div>
      <ul aria-label="Key safeguards">
        <li><Icon name="check" />Drafts, not decisions</li>
        <li><Icon name="shield" />HIPAA-aware deployment</li>
        <li><Icon name="eye" />Reviewable output</li>
      </ul>
    </div>
  );
}

export const Glyph = ({ children }: { children: ReactNode }) => <svg className="hv-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;

/** The person who decides, inside Scout's rings. */
export function Reviewer() {
  return (
    <span className="hv-person" aria-hidden="true">
      <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="80" cy="80" r="54" className="hv-disc" />
        <g className="hv-turn"><path d="M80 12a68 68 0 0 1 59 34M21 114A68 68 0 0 1 14 64M118 136a68 68 0 0 1-50 11" /><g fill="currentColor" stroke="none"><circle cx="80" cy="12" r="3" /><circle cx="139" cy="46" r="3" /><circle cx="21" cy="114" r="3" /><circle cx="14" cy="64" r="3" /><circle cx="118" cy="136" r="3" /><circle cx="68" cy="147" r="3" /></g></g>
        <circle cx="80" cy="68" r="13" strokeWidth="2.6" /><path d="M56 107c2-15 12-22 24-22s22 7 24 22" strokeWidth="2.6" />
      </svg>
      <b><Icon name="check" /></b>
    </span>
  );
}
