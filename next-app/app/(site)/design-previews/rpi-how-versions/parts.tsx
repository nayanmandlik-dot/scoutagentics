import type { CSSProperties } from 'react';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The page's own words. */
export const Title = () => (<><h2>How <span>RI² Works</span></h2><p className="sc-lead">Scout calculates your RI² by analyzing multiple reliability factors with weighted importance</p></>);
export const Custom = () => (<><h3>Customizable Weighting</h3><p className="pv-say">Every organization is different. Scout allows you to customize the weight of each factor based on what matters most to your business and industry.</p></>);
export const FACTORS = [
  { name: 'System Uptime', text: 'Availability across all services', share: 30 },
  { name: 'MTTR', text: 'Time to resolve incidents', share: 25 },
  { name: 'Incident Frequency', text: 'Number of incidents per month', share: 25 },
  { name: 'Performance', text: 'Response times and errors', share: 20 },
];

/** A ring in four parts; `shares` add up to 100. */
export function Ring({ shares, on }: { shares: number[]; on?: number }) {
  return (
    <svg className="ring" viewBox="0 0 400 400" aria-hidden="true">
      {shares.map((share, i) => { const from = shares.slice(0, i).reduce((a, b) => a + b, 0); return <circle key={FACTORS[i].name} data-f={i} data-on={i === on || undefined} cx="200" cy="200" r="178" pathLength={100} strokeDasharray={`${Math.max(share - 3.6, 0.1)} 200`} strokeDashoffset={-(from + 1.8)} transform="rotate(-90 200 200)" />; })}
    </svg>
  );
}
