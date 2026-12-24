'use client';

import './three-views.css';
import { Design, POINTS, Title, vars } from './parts';
import { useSteps } from './useSteps';

const FROM = [40, 110, 180, 250, 320];
/** Many data points flow into one promise. */
const Lineage = () => (
  <svg viewBox="0 0 640 360" role="img" aria-label="Every data point leads to one promise">
    {FROM.map((y, i) => <g key={y} style={vars({ '--i': i })}><path className="a3-line" d={`M70 ${y}C250 ${y} 270 180 440 180`} /><path className="a3-flow" pathLength={100} d={`M70 ${y}C250 ${y} 270 180 440 180`} /><circle className="a3-dot" cx="70" cy={y} r="13" /></g>)}
    <circle className="a3-ring" cx="500" cy="180" r="62" /><path className="a3-tick" d="M476 182l17 17 33-37" /><text x="500" y="284">Promise</text>
  </svg>
);
/** An outcome leads back to its two sources. */
const Trace = () => (
  <svg viewBox="0 0 640 360" role="img" aria-label="An outcome leads back to the agent logic and the policy version">
    {[86, 274].map((y, i) => <g key={y} style={vars({ '--i': i })}><path className="a3-line" d={`M500 180C370 180 370 ${y} 190 ${y}`} /><path className="a3-flow" pathLength={100} d={`M500 180C370 180 370 ${y} 190 ${y}`} /><circle className="a3-ring" cx="150" cy={y} r="42" /></g>)}
    <path className="a3-ink" d="M139 74l-12 12 12 12M161 74l12 12-12 12" /><path className="a3-ink" d="M136 254h20l9 9v31h-29zM143 272h15M143 282h15" />
    <text x="150" y="158">Agent logic</text><text x="150" y="346">Policy version</text>
    <circle className="a3-ring" cx="500" cy="180" r="62" /><path className="a3-tick" d="M476 182l17 17 33-37" /><text x="500" y="284">Outcome</text>
  </svg>
);
/** The score passes the threshold before the action runs. */
const Score = () => (
  <svg viewBox="0 0 640 360" role="img" aria-label="Confidence score 94%, threshold 90%">
    <g transform="translate(-62 0)"><path className="a3-track" d="M130 290A190 190 0 0 1 510 290" /><path className="a3-score" pathLength={100} d="M130 290A190 190 0 0 1 510 290" />
    <path className="a3-mark" d="M473.6 240.1L533.5 220.6" />
    <text className="a3-big" x="320" y="262">94%</text><text x="320" y="306">Confidence Score</text><text className="a3-soft" x="546" y="224">Threshold: 90%</text></g>
  </svg>
);
const VIEWS = [Lineage, Trace, Score];

/** 3. One soft picture on the left that changes with the three points on the right. */
export default function ThreeViews() {
  const { box, on, auto, pick } = useSteps(POINTS.length, 5.5);
  return (
    <section className="pv a3" aria-label="Version 3: Three views">
      <div className="sc-wrap" ref={box}>
        <div className="pv-mid"><Title /></div>
        <div className="a3-two">
          <div className="a3-stage" data-live={auto || undefined}>{VIEWS.map((View, i) => <div key={POINTS[i].title} data-on={i === on || undefined} aria-hidden={i !== on}><View /></div>)}</div>
          <div>
            <Design />
            <ul data-auto={auto || undefined}>{POINTS.map(({ title, text }, i) => <li key={title} data-on={i === on || undefined}><h3><button type="button" aria-pressed={i === on} onClick={() => pick(i)}>{title}</button></h3><p className="pv-say">{text}</p><i key={String(i === on)} /></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
