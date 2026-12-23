'use client';

import './side-by-side.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Delta, Dial, FACTORS, Figure, Live, Reset, Slider, Title, useScore } from './parts';

/** 2. The results stay in view on the left while the visitor goes down the list of sliders on the right. */
export default function SideBySide() {
  const calc = useScore();
  return (
    <section className="pv c2" data-level={calc.level} aria-label="Version 2: Score beside the sliders">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="c2-two">
          <div className="c2-side pv-glass">
            <header><h3>Your RI² Transformation</h3><Live /></header>
            <Dial calc={calc} />
            <Delta calc={calc} />
            <div className="c2-figs">{[0, 1, 2, 3].map((i) => <Figure key={i} at={i} />)}</div>
          </div>
          <div>
            <p className="c2-mini" aria-hidden="true"><span>RI² SCORE</span><b className="pv-num">{calc.score.toFixed(2)}%</b></p>
            <ul>{FACTORS.map((name, i) => <li key={name}><Slider calc={calc} at={i} /></li>)}</ul>
            <Reset calc={calc} />
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
