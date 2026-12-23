import type { CSSProperties } from 'react';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The page's own list, word for word and in the same order. */
export const DOMAINS = ['Operational Health', 'Security & Compliance', 'FinOps', 'Cloud', 'Lifecycle Management', 'Reporting', 'SRE', 'Product Management', 'Architecture', '…and more'];

export const Head = () => (
  <div className="pv-head">
    <p className="sc-kicker">Agents for every area of your company</p>
    <h2>Coordinated AI agents across <span>every domain.</span></h2>
    <p className="sc-lead">ATP delivers enterprise-wide event intelligence plus coordinated AI agents dedicated to every part of your business.</p>
  </div>
);
