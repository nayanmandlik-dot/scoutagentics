import type { CSSProperties } from 'react';
import { BookDemoButton } from '../../../../components/ds/BookDemo';
import Icon from '../../../../components/ds/Icon';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** What the Assessment delivers: the page's own six lines, word for word (first word, then the rest). */
export const ITEMS = [
  ['Evaluate', 'your current infrastructure, governance, and operational maturity.'],
  ['Discover', 'the shadow agents already running across your business.'],
  ['Assess', 'and rank your highest-value agentic opportunities.'],
  ['Uncover', 'gaps in security, compliance, and oversight.'],
  ['Prioritize', 'deployment opportunities with measurable business value.'],
  ['Build', 'a roadmap for scalable, governed AI adoption.'],
] as const;
export const DELIVERS = 'What the Assessment Delivers';

export const Title = () => (<><p className="sc-kicker">The Agentic Readiness Assessment</p><h2>Discover where AI agents can deliver the greatest impact — <span>safely and at scale.</span></h2></>);
export const Lead = () => <p className="sc-lead">The future of enterprise operations is agentic. But before deploying AI agents across your organization, you need a clear understanding of your readiness, risks, and highest-value opportunities. The Assessment — the first step of ATP — is a structured, data-driven evaluation of your organization.</p>;
export const Book = () => <BookDemoButton type="button" className="pv-btn" title="Book a Free Assessment">Book a Free Assessment<Icon name="arrow" /></BookDemoButton>;
