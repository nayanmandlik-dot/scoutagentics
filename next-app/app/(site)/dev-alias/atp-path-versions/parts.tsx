import type { CSSProperties } from 'react';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The page's own four moves, word for word. */
export const MOVES = [
  { title: 'Agentic Readiness Assessment', text: 'We evaluate your infrastructure and governance to identify high-impact deployment zones.' },
  { title: 'Transformation Roadmap Delivery', text: 'You receive a prioritized, data-driven plan with clear deployment sequences tailored to your enterprise.' },
  { title: 'Governed Agent Deployment', text: 'Agents are deployed with built-in governance and human oversight from day one.' },
  { title: 'Scale & Optimize', text: 'Continuously adapts and expands agent capabilities as your maturity grows.' },
];
export const num = (i: number) => `0${i + 1}`;

export const Head = () => (
  <div className="pv-head">
    <p className="sc-kicker">Your path to agentic readiness</p>
    <h2>From digital to agentic — <span>in four governed moves.</span></h2>
    <p className="sc-lead">ATP prepares your organization to operate confidently in an agentic world, starting with a rigorous assessment of your current capabilities.</p>
  </div>
);
