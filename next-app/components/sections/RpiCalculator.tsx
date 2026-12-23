'use client';

import './rpi-calculator.css';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import PlayInView from '../eis/PlayInView';

const FACTORS = [
  ['transit-loss', 'Transit Loss'], ['os-errors', 'OS Errors'], ['transit-latency', 'Transit Latency'],
  ['method-instability', 'Method Instability'], ['application-lag', 'Application Lag'], ['syslog', 'Syslog'],
  ['browser-penalty', 'Browser Penalty'], ['applog', 'Applog'], ['server-penalty', 'Server Penalty'],
  ['ux-degraded', 'UX Degraded'], ['infrastructure-penalty', 'Infrastructure Penalty'],
  ['bdr', 'Business Danger Ratio (BDR)'], ['os-reach', 'OS Reach'],
] as const;

const FIGURES = [
  { to: 1250, label: 'hours per month saved' },
  { to: 67, after: '%', label: 'MTTR Reduction' },
  { before: '$', to: 150, decimals: 1, after: 'M', label: 'annual savings in avoided downtime' },
  { to: 77, after: '%', label: 'Incidents Prevented' },
];

const MAX_PENALTY = 8;
const NONE = FACTORS.map(() => 0);
const COUNT_MS = 2000;

const level = (score: number) => (score >= 96.99 ? 'green' : score > 93 ? 'orange' : 'red');

/**
 * Goes from 0 to 1 once, when the element comes into view; numbers are multiplied by it to count up.
 * It is 1 in the page's HTML, so without script or with reduced motion the final numbers simply stand there.
 */
function useCountUp() {
  const ref = useRef<HTMLDivElement>(null);
  const [part, setPart] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / COUNT_MS);
      setPart(1 - (1 - t) ** 3);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    // The large top margin also counts an element that was scrolled past as seen.
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) { setPart(0); return; }
      seen.disconnect();
      frame = requestAnimationFrame(step);
    }, { rootMargin: '100000px 0px 0px', threshold: 0.6 });
    seen.observe(el);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  return [ref, part] as const;
}

/** Two of the four figures; each pair counts up when it comes into view itself. */
function Figures({ items }: { items: typeof FIGURES }) {
  const [ref, part] = useCountUp();
  return (
    <div className="irc-figs" ref={ref}>
      {items.map(({ before, to, decimals = 0, after, label }) => <div key={label}><b className="irc-num">{before}{(to * part).toFixed(decimals)}{after}</b><span>{label}</span></div>)}
    </div>
  );
}

/** RI² page, interactive calculator: results on top with the round score in the middle, all sliders below. Every slider lowers the score. */
export default function RpiCalculator() {
  const [penalties, setPenalties] = useState<number[]>(NONE);
  const [used, setUsed] = useState(false);
  const [dial, counted] = useCountUp();
  const total = penalties.reduce((sum, value) => sum + value, 0);
  const score = Math.max(0, Math.min(100, 100 - (total / (FACTORS.length * MAX_PENALTY)) * 100));
  // A visitor who already moves a slider gets the real score at once.
  const part = used ? 1 : counted;
  const shown = (score * part).toFixed(2);

  return (
    <section className="irc" data-level={level(score)} aria-labelledby="ri2-impact">
      <PlayInView className="sc-wrap irc-play">
        <div className="irc-head">
          <p className="irc-tag"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="3" /><path d="M8 7h8M8 12h.1M12 12h.1M16 12h.1M8 17h.1M12 17h4" /></svg>Interactive RI² Calculator</p>
          <h2 id="ri2-impact">Calculate your <span>RI² Impact</span></h2>
          <p className="irc-lead">See how Scout can transform your reliability metrics and save costs. Adjust the sliders to see real-time results.</p>
        </div>
        <div className="irc-top">
          <div className="irc-bar"><h3>Your RI² Transformation</h3><span className="irc-live">Live Results</span></div>
          <div className="irc-row">
            <Figures items={FIGURES.slice(0, 2)} />
            <div className="irc-dial" ref={dial} data-done={part === 1 || undefined} data-less={total > 0 || undefined}>
              <svg viewBox="0 0 400 400" aria-hidden="true">
                {Array.from({ length: 60 }, (_, i) => <path key={i} className="irc-mark" d={i % 5 ? 'M200 5v9' : 'M200 0v18'} transform={`rotate(${i * 6} 200 200)`} />)}
                <g transform="rotate(-90 200 200)"><circle className="irc-rest" cx="200" cy="200" r="168" /><circle className="irc-arc" cx="200" cy="200" r="168" pathLength={100} strokeDasharray={`${shown} 200`} /><circle className="irc-run" cx="200" cy="200" r="168" pathLength={100} /></g>
              </svg>
              <div><b className="irc-num">{shown}%</b><span>RI² SCORE</span></div>
            </div>
            <Figures items={FIGURES.slice(2)} />
          </div>
          <div className="irc-foot">
            <p className="irc-delta"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg>+{shown} RI² Score</p>
            <button type="button" className="irc-reset" disabled={!total} onClick={() => setPenalties(NONE)}>Reset</button>
          </div>
        </div>
        <ul>
          {FACTORS.map(([key, label], i) => (
            <li key={key} data-set={penalties[i] > 0 || undefined} data-hint={(!used && i === 0) || undefined} style={{ '--at': penalties[i] / MAX_PENALTY } as CSSProperties}>
              <label htmlFor={`rpi-${key}`}>{label}</label><b className="irc-num">{penalties[i].toFixed(2)}</b>
              <input
                type="range" id={`rpi-${key}`} value={penalties[i]} min="0" max={MAX_PENALTY} step="0.01"
                onChange={(e) => { setUsed(true); setPenalties(penalties.map((value, j) => (j === i ? Number(e.target.value) : value))); }}
              />
            </li>
          ))}
        </ul>
      </PlayInView>
    </section>
  );
}
