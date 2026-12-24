'use client';

import { useId, useState, type CSSProperties } from 'react';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** Factors, limits and sums exactly as in components/sections/RpiCalculator.tsx. */
export const FACTORS = ['Transit Loss', 'OS Errors', 'Transit Latency', 'Method Instability', 'Application Lag', 'Syslog', 'Browser Penalty', 'Applog', 'Server Penalty', 'UX Degraded', 'Infrastructure Penalty', 'Business Danger Ratio (BDR)', 'OS Reach'];
export const MAX = 8;
const NONE = FACTORS.map(() => 0);

export function useScore() {
  const [values, setValues] = useState<number[]>(NONE);
  const [used, setUsed] = useState(false);
  const total = values.reduce((sum, value) => sum + value, 0);
  const score = Math.max(0, Math.min(100, 100 - (total / (FACTORS.length * MAX)) * 100));
  return {
    values, used, score, total,
    level: score >= 96.99 ? 'green' : score > 93 ? 'orange' : 'red',
    set: (at: number, value: number) => { setUsed(true); setValues(values.map((v, i) => (i === at ? value : v))); },
    reset: () => setValues(NONE),
  };
}
type Calc = ReturnType<typeof useScore>;

export const Title = () => (<><p className="pv-tag"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="3" /><path d="M8 7h8M8 12h.1M12 12h.1M16 12h.1M8 17h.1M12 17h4" /></svg>Interactive RI² Calculator</p><h2>Calculate your <span>RI² Impact</span></h2><p className="sc-lead">See how Scout can transform your reliability metrics and save costs. Adjust the sliders to see real-time results.</p></>);
export const Live = () => <span className="live">Live Results</span>;
export const Delta = ({ calc }: { calc: Calc }) => <p className="delta"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg>+{calc.score.toFixed(2)} RI² Score</p>;
export const Reset = ({ calc }: { calc: Calc }) => <button type="button" className="reset" disabled={!calc.total} onClick={calc.reset}>Reset</button>;

const FIGURES = [['1250', 'hours per month saved'], ['67%', 'MTTR Reduction'], ['$150.0M', 'annual savings in avoided downtime'], ['77%', 'Incidents Prevented']];
export const Figure = ({ at }: { at: number }) => <div className="fig"><b className="pv-num">{FIGURES[at][0]}</b><span>{FIGURES[at][1]}</span></div>;

export function Slider({ calc, at }: { calc: Calc; at: number }) {
  const id = useId();
  const value = calc.values[at];
  return (
    <div className="sl" data-set={value > 0 || undefined} data-hint={(!calc.used && at === 0) || undefined} style={vars({ '--at': value / MAX })}>
      <label htmlFor={id}>{FACTORS[at]}</label><b className="pv-num">{value.toFixed(2)}</b>
      <input id={id} type="range" min="0" max={MAX} step="0.01" value={value} onChange={(e) => calc.set(at, Number(e.target.value))} />
    </div>
  );
}

export function Dial({ calc, ticks }: { calc: Calc; ticks?: boolean }) {
  return (
    <div className="dial">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        {ticks && Array.from({ length: 60 }, (_, i) => <path key={i} className="dial-tick" d={i % 5 ? 'M200 5v9' : 'M200 0v18'} transform={`rotate(${i * 6} 200 200)`} />)}
        <g transform="rotate(-90 200 200)"><circle className="dial-rest" cx="200" cy="200" r="168" /><circle className="dial-arc" cx="200" cy="200" r="168" pathLength={100} strokeDasharray={`${calc.score.toFixed(2)} 200`} /><circle className="dial-run" cx="200" cy="200" r="168" pathLength={100} /></g>
      </svg>
      <div><b className="pv-num">{calc.score.toFixed(2)}%</b><span>RI² SCORE</span></div>
    </div>
  );
}
