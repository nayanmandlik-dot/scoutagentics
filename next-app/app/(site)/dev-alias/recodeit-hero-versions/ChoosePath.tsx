'use client';

import './choose-path.css';
import { useState } from 'react';
import PlayInView from '../../../../components/eis/PlayInView';
import { Badge, Buttons, Lead, Points, vars } from './parts';

const PATHS = [
  { name: 'Upgrade', text: 'Upgrade existing COBOL code on the mainframe.' },
  { name: 'Refactor', text: 'Refactor existing COBOL code on the mainframe.' },
  { name: 'Convert', text: 'Modernize to Java, C++, and more.' },
];
const THREADS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
/** Middle of the wide drawing, and where its three paths end. */
const MID = 148;
const ENDS = [38, 148, 258];
/** One loose thread of code before RecodeIT: it wanders, then joins the others at the ring. */
const before = (t: number) => `M-20 ${MID + t * 31}C120 ${MID + t * 31 + (t % 2 ? 50 : -50)} 210 ${MID - t * 32} 330 ${MID + t * 20}S500 ${MID + t * 4} 560 ${MID + t * 3}`;
/** After it: neat threads towards end `end`. */
const after = (t: number, end: number) => `M640 ${MID + t * 3}C760 ${MID + t * 3} 750 ${end + t * 5} 868 ${end + t * 5}`;
const down = (t: number, end: number) => `M${180 + t * 3} 190C${180 + t * 3} 265 ${end + t * 4} 250 ${end + t * 4} 340`;
const downIn = (t: number) => `M${180 + t * 40} -10C${180 + t * 40 + (t % 2 ? 40 : -40)} 50 ${180 - t * 26} 80 ${180 + t * 3} 130`;

/** 2. Tangled lines of legacy code run into RecodeIT and leave as three clear paths. The visitor picks one. */
export default function ChoosePath() {
  const [on, setOn] = useState(0);
  const paths = (wide: boolean) => PATHS.map((p, i) => (
    <g key={p.name} className="r2-out" data-on={i === on || undefined}>
      {THREADS.slice(2, 7).map((t) => <path key={t} d={wide ? after(t, ENDS[i]) : down(t, 60 + i * 120)} />)}
      <path className="r2-run" pathLength={100} d={wide ? after(0, ENDS[i]) : down(0, 60 + i * 120)} />
    </g>
  ));
  const ring = (x: number, y: number) => <g className="r2-ring"><circle cx={x} cy={y} r="58" /><circle cx={x} cy={y} r="40" /><circle cx={x} cy={y} r="74" className="r2-spin" pathLength={60} style={{ transformOrigin: `${x}px ${y}px` }} /></g>;
  return (
    <section className="rv r2" aria-label="Version 2: Choose your path">
      <PlayInView className="rv-play">
        <div className="sc-wrap r2-copy">
          <Badge />
          <h2>Understand your mainframe applications <span>Modernize with confidence.</span></h2>
          <Lead />
          <Buttons />
        </div>
        <div className="r2-stage">
          <svg className="r2-wide" viewBox="0 0 1200 296" fill="none" aria-hidden="true">
            <g className="r2-in">{THREADS.map((t) => <path key={t} d={before(t)} />)}{[-3, 0, 2].map((t, i) => <path key={`r${t}`} className="r2-run" pathLength={100} d={before(t)} style={vars({ '--i': i })} />)}</g>
            {paths(true)}
            {ring(600, MID)}
          </svg>
          <svg className="r2-tall" viewBox="0 0 360 340" fill="none" aria-hidden="true">
            <g className="r2-in">{THREADS.map((t) => <path key={t} d={downIn(t)} />)}<path className="r2-run" pathLength={100} d={downIn(2)} /></g>
            {paths(false)}
            <g style={{ scale: 0.62, transformOrigin: '180px 160px' }}>{ring(180, 160)}</g>
            <text x="180" y="164">RecodeIT</text>
          </svg>
          <p className="r2-from"><b>Legacy COBOL applications</b></p>
          <p className="r2-mid" aria-hidden="true">RecodeIT</p>
          <div className="r2-ends" role="group" aria-label="Choose your next step">
            {PATHS.map((p, i) => <button key={p.name} type="button" aria-pressed={i === on} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}><b>{p.name}</b><span>{p.text}</span></button>)}
          </div>
          <p className="r2-note" aria-hidden="true">{PATHS[on].text}</p>
        </div>
        <Points />
      </PlayInView>
    </section>
  );
}
