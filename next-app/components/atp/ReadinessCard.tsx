import './readiness-card.css';
import type { CSSProperties } from 'react';
import { BookDemoButton } from '../ds/BookDemo';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';

const order = (i: number) => ({ '--i': i }) as CSSProperties;
const DELIVERS = [
  'Evaluate your current infrastructure, governance, and operational maturity.',
  'Discover the shadow agents already running across your business.',
  'Assess and rank your highest-value agentic opportunities.',
  'Uncover gaps in security, compliance, and oversight.',
  'Prioritize deployment opportunities with measurable business value.',
  'Build a roadmap for scalable, governed AI adoption.',
];

/** "The Agentic Readiness Assessment": a light walks down the card and ticks off each result while the ring at the top fills. */
export default function ReadinessCard() {
  return (
    <section className="ras" aria-labelledby="readiness-title">
      <PlayInView className="sc-wrap ras-two">
        <div>
          <p className="ras-kicker">The Agentic Readiness Assessment</p>
          <h2 id="readiness-title">Discover where AI agents can deliver the greatest impact — <span>safely and at scale.</span></h2>
          <p className="ras-lead">The future of enterprise operations is agentic. But before deploying AI agents across your organization, you need a clear understanding of your readiness, risks, and highest-value opportunities. The Assessment — the first step of ATP — is a structured, data-driven evaluation of your organization.</p>
          <BookDemoButton type="button" className="ras-act" title="Book a Free Assessment">Book a Free Assessment<Icon name="arrow" /></BookDemoButton>
        </div>
        <div className="ras-box">
          <div className="ras-top">
            <h3>What the Assessment Delivers</h3>
            <svg viewBox="0 0 44 44" fill="none" aria-hidden="true">
              <circle cx="22" cy="22" r="18" stroke="#8fc3d3" strokeOpacity="0.25" strokeWidth="4" />
              {DELIVERS.map((line, i) => <circle key={line} className="ras-part" style={order(i)} cx="22" cy="22" r="18" stroke="#38d5f5" strokeWidth="4" strokeLinecap="round" pathLength={60} strokeDasharray="6.2 53.8" transform={`rotate(${i * 60 - 78} 22 22)`} />)}
            </svg>
          </div>
          <ul>
            {DELIVERS.map((line, i) => (
              <li key={line} style={order(i)}>
                <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <circle cx="16" cy="16" r="14" stroke="#8fc3d3" strokeOpacity="0.4" strokeWidth="1.6" />
                  <circle className="ras-disc" cx="16" cy="16" r="15" fill="#38d5f5" />
                  <path className="ras-tick" pathLength={10} d="M10 16.5l4.2 4.2L22.5 12" stroke="#04202b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </PlayInView>
    </section>
  );
}
