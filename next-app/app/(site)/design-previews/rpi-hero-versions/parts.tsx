import type { CSSProperties } from 'react';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The page's own words and numbers. */
export const Badge = () => <p className="pv-badge">Core Feature - Reliability Intelligence Index</p>;
export const Text = () => <p className="pv-text">A unified, real-time reliability score that transforms complex infrastructure metrics into a single, actionable number. <strong>Make faster decisions, prevent incidents,</strong> and prove the value of your reliability investments.</p>;
export const Ticks = () => <ul className="pv-ticks">{['Single metric for all stakeholders', 'Real-time visibility into system health', 'Predict and prevent incidents before they occur'].map((t) => <li key={t}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#38d5f5" /><path d="M7.5 12.3l3 3 6-6.3" stroke="#04202b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>{t}</li>)}</ul>;
export const Copy = () => <div className="pv-copy"><Badge /><h1>Reliability <span>Intelligence Index</span></h1><Text /><Ticks /></div>;
export const Readings = ({ all }: { all?: boolean }) => <div className="pv-read">{[['97', 'RI² Score'], ['99.9%', 'Uptime'], ['15min', 'Avg MTTR']].slice(all ? 0 : 1).map(([v, n]) => <p key={n}><b>{v}</b><span>{n}</span></p>)}</div>;
/** From "How RI² Works" on the same page. */
export const FACTORS = [{ name: 'System Uptime', share: 30 }, { name: 'MTTR', share: 25 }, { name: 'Incident Frequency', share: 25 }, { name: 'Performance', share: 20 }];
export const Teal = () => <defs><linearGradient id="r-teal" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#1aa3c4" /><stop offset="1" stopColor="#6fe9ff" /></linearGradient></defs>;
