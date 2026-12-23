/** The eight small moving pictures of MeetAgents.tsx; styles and motion are in meet-agents.css. */
import type { CSSProperties } from 'react';

const at = (i: number) => ({ '--i': i }) as CSSProperties;
const Tick = ({ x, y }: { x: number; y: number }) => <><circle className="moa-lit" cx={x} cy={y} r="12" /><path className="moa-ink" d={`M${x - 5} ${y + 0.5}l3.7 3.7 6.5-7.5`} /></>;

/** The known line goes on into the future and shows a hotspot. */
export const Forecast = () => (
  <svg className="moa-draw" viewBox="0 0 200 120" aria-hidden="true">
    <path className="moa-soft moa-dash" d="M88 12V108" /><path className="moa-line" d="M12 92L38 76 60 84 88 58" />
    {[[98, 60], [108, 62], [118, 59], [127, 51], [155, 34], [165, 30], [175, 26], [185, 22]].map(([x, y], i) => <circle key={x} className="moa-lit moa-pop" style={at(i)} cx={x} cy={y} r="3.2" />)}
    <circle className="moa-node" cx="88" cy="58" r="8" /><circle className="moa-bad moa-pop" style={at(9)} cx="141" cy="42" r="10" />
  </svg>
);
/** A setting moves away from where it should be. */
export const Drift = () => (
  <svg className="moa-draw" viewBox="0 0 200 120" aria-hidden="true">
    <path className="moa-soft moa-dash" d="M12 34H184" /><path className="moa-line" d="M12 34C80 34 116 44 184 92" /><path className="moa-run" pathLength={100} d="M12 34C80 34 116 44 184 92" />
    <g className="moa-pop" style={at(6)}><path className="moa-warn" d="M184 46V78M178 52l6-7 6 7M178 72l6 7 6-7" /></g><circle className="moa-node" cx="184" cy="34" r="8" /><circle className="moa-bad" cx="184" cy="92" r="9" />
  </svg>
);
/** One path is at risk; the traffic takes the healthy one. */
export const Path = () => (
  <svg className="moa-draw" viewBox="0 0 200 120" aria-hidden="true">
    <path className="moa-warn moa-dash" d="M20 60C50 6 150 6 180 60" strokeOpacity="0.7" /><path className="moa-soft" d="M20 60H180" /><path className="moa-line" d="M20 60C50 114 150 114 180 60" /><path className="moa-run" pathLength={100} d="M20 60C50 114 150 114 180 60" />
    <circle className="moa-node" cx="20" cy="60" r="11" /><circle className="moa-node" cx="180" cy="60" r="11" /><g className="moa-pop"><circle className="moa-bad" cx="100" cy="20" r="11" /><path className="moa-warn" d="M96 16l8 8M104 16l-8 8" /></g>
  </svg>
);
/** Four sources become one story. */
export const Blend = () => (
  <svg className="moa-draw" viewBox="0 0 200 120" aria-hidden="true">
    {[14, 45, 75, 106].map((y, i) => <g key={y} style={at(i)}><path className="moa-soft" d={`M16 ${y}C64 ${y} 66 60 112 60`} /><path className="moa-run" pathLength={100} d={`M16 ${y}C64 ${y} 66 60 112 60`} /><circle className="moa-node" cx="16" cy={y} r="8" /></g>)}
    <path className="moa-line" d="M126 60H186" strokeWidth="5" /><circle className="moa-main" cx="118" cy="60" r="18" /><circle className="moa-lit" cx="118" cy="60" r="7" />
  </svg>
);
/** The direction shows early. */
export const Trend = () => (
  <svg className="moa-draw" viewBox="0 0 200 120" aria-hidden="true">
    {[24, 34, 30, 52, 70].map((h, i) => <rect key={h} className="moa-bar" style={at(i)} x={18 + i * 34} y={110 - h} width="20" height={h} rx="6" fillOpacity={0.35 + i * 0.15} />)}
    <path className="moa-pale" d="M24 66L62 52 98 58 172 16M154 13l19 3-7 18" />
  </svg>
);
/** The coordinator speaks with every agent. */
export const Command = () => (
  <svg className="moa-draw" viewBox="0 0 200 120" aria-hidden="true">
    {[[24, 22], [100, 10], [176, 22], [176, 98], [100, 110], [24, 98]].map(([x, y], i) => <g key={`${x} ${y}`} style={at(i)}><path className="moa-soft" d={`M100 60L${x} ${y}`} /><path className="moa-run" pathLength={100} d={`M100 60L${x} ${y}`} /><circle className="moa-node" cx={x} cy={y} r="9" /></g>)}
    <circle className="moa-main" cx="100" cy="60" r="21" /><circle className="moa-lit" cx="100" cy="60" r="8" />
  </svg>
);
/** Old code goes in, new code comes out. */
export const Transform = () => (
  <svg className="moa-draw" viewBox="0 0 200 120" aria-hidden="true">
    <path className="moa-warn" d="M10 32H48M10 52H34M10 72H52M10 92H40" strokeOpacity="0.75" /><path className="moa-soft" d="M58 60H72M128 60H140" />
    <circle className="moa-main" cx="100" cy="60" r="27" /><path className="moa-pale" d="M88 53h23M105 47l6 6-6 6M112 68H89M95 62l-6 6 6 6" strokeWidth="3" />
    {['M150 32H190', 'M158 52H184', 'M158 72H192', 'M150 92H178'].map((d, i) => <path key={d} className="moa-line moa-pop" style={at(i * 2)} d={d} strokeWidth="3.4" />)}
  </svg>
);
/** Every rule is checked. */
export const Judge = () => (
  <svg className="moa-draw" viewBox="0 0 200 120" aria-hidden="true">
    <rect className="moa-main" x="34" y="4" width="132" height="112" rx="18" strokeOpacity="0.8" />
    {[[30, 142], [60, 128], [90, 136]].map(([y, end], i) => <g key={y}><path className="moa-soft" d={`M88 ${y}H${end}`} strokeWidth="4" /><circle className="moa-soft" cx="62" cy={y} r="11" /><g className="moa-pop" style={at(i * 3)}><Tick x={62} y={y} /></g></g>)}
  </svg>
);
