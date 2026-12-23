import './what-is-ri2.css';
import type { CSSProperties } from 'react';
import PlayInView from '../eis/PlayInView';

const order = (i: number) => ({ '--i': i }) as CSSProperties;

/** Four measurements run into one score. */
const Unified = () => (
  <svg viewBox="0 0 320 150" aria-hidden="true">
    {[16, 55, 95, 134].map((y, i) => { const d = `M34 ${y}C120 ${y} 110 75 190 75`; return <g key={y} style={order(i)}><path className="wri-soft" d={d} /><path className="wri-run" pathLength={100} d={d} /><circle className="wri-node" cx="24" cy={y} r="10" /></g>; })}
    <circle className="wri-track" cx="244" cy="75" r="50" /><circle className="wri-score" cx="244" cy="75" r="50" pathLength={100} transform="rotate(-90 244 75)" /><text x="245" y="85">RI²</text>
  </svg>
);

/** The heights the live line passes; .wri-live in the css file uses the same six numbers. */
const LEVELS = [58, 98, 42, 82, 64, 106];
const STEP = 44;
const WAVE = Array.from({ length: 12 }, (_, k) => { const x = 250 - STEP * 6 + STEP * k; const from = LEVELS[k % 6]; const to = LEVELS[(k + 1) % 6]; return `${k ? '' : `M${x} ${from}`}C${x + 16} ${from} ${x + 28} ${to} ${x + STEP} ${to}`; }).join('');
/** A line that never stops, with its newest value at the end. */
const Live = () => (
  <svg viewBox="0 0 320 150" aria-hidden="true">
    <defs><linearGradient id="wri-fade"><stop stopColor="#fff" stopOpacity="0" /><stop offset="0.45" stopColor="#fff" /></linearGradient><mask id="wri-window" maskUnits="userSpaceOnUse" x="0" y="0" width="250" height="150"><rect width="250" height="150" fill="url(#wri-fade)" /></mask></defs>
    <path className="wri-soft wri-dots" d="M14 20H306M14 75H306M14 130H306" /><g mask="url(#wri-window)"><path className="wri-line wri-wave" d={WAVE} /></g>
    <g className="wri-live"><circle className="wri-pulse" cx="250" cy={LEVELS[0]} r="11" /><circle className="wri-lit" cx="250" cy={LEVELS[0]} r="9" /></g>
  </svg>
);

/** The drop is seen in advance and avoided; the line stays up. */
const Predict = () => (
  <svg viewBox="0 0 320 150" aria-hidden="true">
    <path className="wri-line" d="M14 98C44 98 48 74 78 78S116 66 142 66" />
    <g className="wri-risk"><path className="wri-warn wri-dots" d="M142 66C186 66 186 126 246 128" /><circle className="wri-bad" cx="262" cy="128" r="13" /><path className="wri-warn" d="M262 121.5V129M262 134v.1" /></g>
    <path className="wri-line wri-safe" pathLength={100} d="M142 66C196 66 214 34 300 30" /><circle className="wri-lit wri-end" cx="302" cy="30" r="8" />
    <g className="wri-guard"><path className="wri-main" d="M142 32c11 8 21 11 32 11v28c0 24-13 38-32 47-19-9-32-23-32-47V43c11 0 21-3 32-11z" /><path className="wri-tick" d="M129 74l9 9 17-19" /></g>
  </svg>
);

const POINTS = [
  { title: 'Unified Metric', text: 'Combines uptime, MTTR, incident frequency, and system performance into one easy-to-understand number that everyone can track.', Picture: Unified },
  { title: 'Real-Time Updates', text: 'Your RI² score updates continuously as your infrastructure changes, giving you instant visibility into reliability trends and anomalies.', Picture: Live },
  { title: 'Predictive Power', text: 'AI-powered analysis predicts potential issues before they impact your RI², allowing you to take proactive action and maintain high reliability.', Picture: Predict },
];

/** RI² page, "What is RI²?": each card has a small moving picture of its point while a light moves over the three cards. */
export default function WhatIsRi2() {
  return (
    <section className="wri" aria-labelledby="what-is-ri2">
      <PlayInView className="sc-wrap wri-play">
        <div className="wri-head">
          <h2 id="what-is-ri2">What is <span>RI²?</span></h2>
          <p className="wri-lead">The Reliability Intelligence Index (RI²) is a comprehensive score (0-100) that measures your infrastructure&apos;s reliability health by analyzing multiple factors in real-time.</p>
        </div>
        <ul>
          {POINTS.map(({ title, text, Picture }, i) => (
            <li key={title} style={order(i)}>
              <div className="wri-pic"><Picture /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </PlayInView>
    </section>
  );
}
