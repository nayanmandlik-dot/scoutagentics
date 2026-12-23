import type { CSSProperties } from 'react';

const at = (i: number) => ({ '--i': i }) as CSSProperties;
const Tick = ({ x, y }: { x: number; y: number }) => <><circle className="g-lit" cx={x} cy={y} r="12" /><path className="g-ink" d={`M${x - 5} ${y + 0.5}l3.7 3.7 6.5-7.5`} /></>;

/** The known line goes on into the future and shows a hotspot. */
export const Forecast = () => (
  <svg className="g" viewBox="0 0 200 120" aria-hidden="true">
    <path className="g-soft g-dash" d="M88 12V108" /><path className="g-line" d="M12 92L38 76 60 84 88 58" />
    {[[98, 60], [108, 62], [118, 59], [127, 51], [155, 34], [165, 30], [175, 26], [185, 22]].map(([x, y], i) => <circle key={x} className="g-lit g-pop" style={at(i)} cx={x} cy={y} r="3.2" />)}
    <circle className="g-node" cx="88" cy="58" r="8" /><circle className="g-bad g-pop" style={at(9)} cx="141" cy="42" r="10" />
  </svg>
);
/** A setting moves away from where it should be. */
export const Drift = () => (
  <svg className="g" viewBox="0 0 200 120" aria-hidden="true">
    <path className="g-soft g-dash" d="M12 34H184" /><path className="g-line" d="M12 34C80 34 116 44 184 92" /><path className="g-run" pathLength={100} d="M12 34C80 34 116 44 184 92" />
    <g className="g-pop" style={at(6)}><path className="g-warn" d="M184 46V78M178 52l6-7 6 7M178 72l6 7 6-7" /></g><circle className="g-node" cx="184" cy="34" r="8" /><circle className="g-bad" cx="184" cy="92" r="9" />
  </svg>
);
/** One path is at risk; the traffic takes the healthy one. */
export const Path = () => (
  <svg className="g" viewBox="0 0 200 120" aria-hidden="true">
    <path className="g-warn g-dash" d="M20 60C50 6 150 6 180 60" strokeOpacity="0.7" /><path className="g-soft" d="M20 60H180" /><path className="g-line" d="M20 60C50 114 150 114 180 60" /><path className="g-run" pathLength={100} d="M20 60C50 114 150 114 180 60" />
    <circle className="g-node" cx="20" cy="60" r="11" /><circle className="g-node" cx="180" cy="60" r="11" /><g className="g-pop"><circle className="g-bad" cx="100" cy="20" r="11" /><path className="g-warn" d="M96 16l8 8M104 16l-8 8" /></g>
  </svg>
);
/** Four sources become one story. */
export const Blend = () => (
  <svg className="g" viewBox="0 0 200 120" aria-hidden="true">
    {[14, 45, 75, 106].map((y, i) => <g key={y} style={at(i)}><path className="g-soft" d={`M16 ${y}C64 ${y} 66 60 112 60`} /><path className="g-run" pathLength={100} d={`M16 ${y}C64 ${y} 66 60 112 60`} /><circle className="g-node" cx="16" cy={y} r="8" /></g>)}
    <path className="g-line" d="M126 60H186" strokeWidth="5" /><circle className="g-main" cx="118" cy="60" r="18" /><circle className="g-lit" cx="118" cy="60" r="7" />
  </svg>
);
/** The direction shows early. */
export const Trend = () => (
  <svg className="g" viewBox="0 0 200 120" aria-hidden="true">
    {[24, 34, 30, 52, 70].map((h, i) => <rect key={h} className="g-bar" style={at(i)} x={18 + i * 34} y={110 - h} width="20" height={h} rx="6" fillOpacity={0.35 + i * 0.15} />)}
    <path className="g-pale" d="M24 66L62 52 98 58 172 16M154 13l19 3-7 18" />
  </svg>
);
/** The coordinator speaks with every agent. */
export const Command = () => (
  <svg className="g" viewBox="0 0 200 120" aria-hidden="true">
    {[[24, 22], [100, 10], [176, 22], [176, 98], [100, 110], [24, 98]].map(([x, y], i) => <g key={`${x} ${y}`} style={at(i)}><path className="g-soft" d={`M100 60L${x} ${y}`} /><path className="g-run" pathLength={100} d={`M100 60L${x} ${y}`} /><circle className="g-node" cx={x} cy={y} r="9" /></g>)}
    <circle className="g-main" cx="100" cy="60" r="21" /><circle className="g-lit" cx="100" cy="60" r="8" />
  </svg>
);
/** Old code goes in, new code comes out. */
export const Transform = () => (
  <svg className="g" viewBox="0 0 200 120" aria-hidden="true">
    <path className="g-warn" d="M10 32H48M10 52H34M10 72H52M10 92H40" strokeOpacity="0.75" /><path className="g-soft" d="M58 60H72M128 60H140" />
    <circle className="g-main" cx="100" cy="60" r="27" /><path className="g-pale" d="M88 53h23M105 47l6 6-6 6M112 68H89M95 62l-6 6 6 6" strokeWidth="3" />
    {['M150 32H190', 'M158 52H184', 'M158 72H192', 'M150 92H178'].map((d, i) => <path key={d} className="g-line g-pop" style={at(i * 2)} d={d} strokeWidth="3.4" />)}
  </svg>
);
/** Every rule is checked. */
export const Judge = () => (
  <svg className="g" viewBox="0 0 200 120" aria-hidden="true">
    <rect className="g-main" x="34" y="4" width="132" height="112" rx="18" strokeOpacity="0.8" />
    {[[30, 142], [60, 128], [90, 136]].map(([y, end], i) => <g key={y}><path className="g-soft" d={`M88 ${y}H${end}`} strokeWidth="4" /><circle className="g-soft" cx="62" cy={y} r="11" /><g className="g-pop" style={at(i * 3)}><Tick x={62} y={y} /></g></g>)}
  </svg>
);
