'use client';

import { useState } from 'react';

const FACTORS = [
  ['transit-loss', 'Transit Loss'], ['os-errors', 'OS Errors'], ['transit-latency', 'Transit Latency'],
  ['method-instability', 'Method Instability'], ['application-lag', 'Application Lag'], ['syslog', 'Syslog'],
  ['browser-penalty', 'Browser Penalty'], ['applog', 'Applog'], ['server-penalty', 'Server Penalty'],
  ['ux-degraded', 'UX Degraded'], ['infrastructure-penalty', 'Infrastructure Penalty'],
  ['bdr', 'Business Danger Ratio (BDR)'], ['os-reach', 'OS Reach'],
] as const;

const MAX_PENALTY = 8;
const TICKS = 60;

const level = (score: number) => (score >= 96.99 ? 'green' : score > 93 ? 'orange' : 'red');

/** Dial marks: a longer one every fifth tick. */
function Tick({ index }: { index: number }) {
  const major = index % 5 === 0;
  const angle = ((index * 360) / TICKS - 90) * (Math.PI / 180);
  const at = (radius: number) => [(100 + radius * Math.cos(angle)).toFixed(2), (100 + radius * Math.sin(angle)).toFixed(2)];
  const [x1, y1] = at(99);
  const [x2, y2] = at(major ? 90 : 95);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={major ? 'rgba(233,234,236,0.14)' : 'rgba(233,234,236,0.08)'} strokeWidth={major ? 2 : 1} strokeLinecap="round" />;
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rpi-metric-card">
      <div className="rpi-metric-value">{value}</div>
      <div className="rpi-metric-label">{label}</div>
    </div>
  );
}

/** Interactive RI² calculator: every slider lowers the score. */
export default function RpiCalculator() {
  const [penalties, setPenalties] = useState<number[]>(() => FACTORS.map(() => 0));
  const total = penalties.reduce((sum, value) => sum + value, 0);
  const score = Math.max(0, Math.min(100, 100 - (total / (FACTORS.length * MAX_PENALTY)) * 100));

  return (
    <section className="rpi-calculator-section">
      <div className="container">
        <div className="rpi-calculator-header">
          <div className="rpi-calculator-tag"><i className="fas fa-calculator" aria-hidden="true"></i> <span>Interactive RI² Calculator</span></div>
          <h2 className="rpi-calc-title">Calculate your<br /><span className="rpi-calc-accent">RI² Impact</span></h2>
          <p className="rpi-calc-description">See how Scout can transform your reliability metrics and save costs. Adjust the sliders to see real-time results.</p>
        </div>
        <div className="rpi-transformation-panel">
          <div className="rpi-panel-header">
            <h3 className="rpi-panel-title">Your RI² Transformation</h3>
            <span className="rpi-live-badge">Live Results</span>
          </div>
          <div className="rpi-panel-body row align-items-center g-4 mb-4">
            <div className="rpi-panel-metrics col-12 col-md-6 col-lg-4 order-1 order-lg-1 d-flex flex-column gap-3">
              <Metric value="1250" label="hours per month saved" />
              <Metric value="67%" label="MTTR Reduction" />
            </div>
            <div className="rpi-panel-metrics col-12 col-md-6 col-lg-4 order-2 order-lg-3 d-flex flex-column gap-3">
              <Metric value="$150.0M" label="annual savings in avoided downtime" />
              <Metric value="77%" label="Incidents Prevented" />
            </div>
            <div className="rpi-score-container col-12 col-md-12 col-lg-4 order-3 order-lg-2 d-flex justify-content-center">
              <div className="rpi-gauge-wrapper">
                <svg className="rpi-gauge-ticks" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  {Array.from({ length: TICKS }, (_, i) => <Tick key={i} index={i} />)}
                </svg>
                <div className={`rpi-score-circle rpi-score-${level(score)}`}>
                  <span className="rpi-score">{score.toFixed(2)}%</span>{' '}
                  <span className="rpi-score-label">RI² SCORE</span>
                </div>
              </div>
            </div>
          </div>
          <div className={`rpi-delta-container rpi-delta-${level(score)}`}>
            <i className="fas fa-arrow-trend-up rpi-trend-icon" aria-hidden="true"></i>{' '}
            <span className="rpi-delta">+{score.toFixed(2)} RI² Score</span>
          </div>
        </div>
        <div className="rpi-sliders-grid">
          {FACTORS.map(([key, label], i) => (
            <div key={key} className="rpi-slider-group">
              <label className="rpi-slider-label" htmlFor={`rpi-${key}`}>{label}</label>
              <div className="rpi-slider-wrapper">
                <input type="number" id={`rpi-${key}-number`} className="rpi-input rpi-number-input" value={penalties[i].toFixed(2)} min="0" max={MAX_PENALTY} step="0.01" readOnly />{' '}
                <input
                  type="range" id={`rpi-${key}`} className="rpi-input rpi-range-input" value={penalties[i]} min="0" max={MAX_PENALTY} step="0.01"
                  onChange={(e) => setPenalties(penalties.map((value, j) => (j === i ? Number(e.target.value) : value)))}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
