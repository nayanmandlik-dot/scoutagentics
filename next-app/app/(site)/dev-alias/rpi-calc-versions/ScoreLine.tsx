'use client';

import './score-line.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Delta, FACTORS, Figure, Live, MAX, Reset, Slider, Title, useScore } from './parts';

/** 4. The score as one long line. Every slider takes a piece off its end, so the visitor sees what costs the most. */
export default function ScoreLine() {
  const calc = useScore();
  return (
    <section className="pv c4" data-level={calc.level} aria-label="Version 4: The score line">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="c4-head"><p><b className="pv-num">{calc.score.toFixed(2)}%</b><span>RI² SCORE</span></p><div><Live /><Delta calc={calc} /></div></div>
        <div className="c4-line" aria-hidden="true"><i style={{ width: `${calc.score.toFixed(3)}%` }} />{FACTORS.map((name, i) => <u key={name} style={{ width: `${((calc.values[i] / (FACTORS.length * MAX)) * 100).toFixed(3)}%` }} />)}</div>
        <ul>{FACTORS.map((name, i) => <li key={name}><Slider calc={calc} at={i} /></li>)}</ul>
        <div className="c4-res"><header><h3>Your RI² Transformation</h3><Reset calc={calc} /></header><div>{[0, 1, 2, 3].map((i) => <Figure key={i} at={i} />)}</div></div>
      </PlayInView>
    </section>
  );
}
