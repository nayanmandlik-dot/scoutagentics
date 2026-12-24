'use client';

import './one-factor.css';
import { useState } from 'react';
import PlayInView from '../../../../components/eis/PlayInView';
import { Delta, FACTORS, Figure, Live, MAX, Reset, Slider, Title, useScore, vars } from './parts';

const PART = 100 / FACTORS.length;
const SHOWN = PART - 2.6;

/** 3. The ring has one part for each factor. The visitor picks a factor and gets one large slider for it. */
export default function OneFactor() {
  const calc = useScore();
  const [on, setOn] = useState(0);
  return (
    <section className="pv c3" data-level={calc.level} aria-label="Version 3: One factor at a time">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="c3-two">
          <div className="dial">
            <svg viewBox="0 0 400 400" aria-hidden="true">
              {FACTORS.map((name, i) => <g key={name} transform={`rotate(${(-90 + (i * 360) / FACTORS.length).toFixed(3)} 200 200)`} data-on={i === on || undefined} style={vars({ '--i': i })} onClick={() => setOn(i)}>
                <circle className="c3-part" cx="200" cy="200" r="172" pathLength={100} strokeDasharray={`${SHOWN.toFixed(3)} 200`} strokeDashoffset="-1.3" />
                {calc.values[i] > 0 && <circle className="c3-loss" cx="200" cy="200" r="172" pathLength={100} strokeDasharray={`${((calc.values[i] / MAX) * SHOWN).toFixed(3)} 200`} strokeDashoffset="-1.3" />}
              </g>)}
            </svg>
            <div><b className="pv-num">{calc.score.toFixed(2)}%</b><span>RI² SCORE</span></div>
          </div>
          <div>
            <div className="c3-one pv-glass"><Slider key={on} calc={calc} at={on} /></div>
            <ul>{FACTORS.map((name, i) => <li key={name}><button type="button" aria-pressed={i === on} data-set={calc.values[i] > 0 || undefined} onClick={() => setOn(i)}>{name}{calc.values[i] > 0 && <b>{calc.values[i].toFixed(2)}</b>}</button></li>)}</ul>
            <div className="c3-foot"><Delta calc={calc} /><Reset calc={calc} /></div>
          </div>
        </div>
        <div className="c3-res"><header><h3>Your RI² Transformation</h3><Live /></header><div>{[0, 1, 2, 3].map((i) => <Figure key={i} at={i} />)}</div></div>
      </PlayInView>
    </section>
  );
}
