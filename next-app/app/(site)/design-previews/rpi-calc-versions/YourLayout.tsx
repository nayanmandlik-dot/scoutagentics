'use client';

import './your-layout.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Delta, Dial, FACTORS, Figure, Live, Reset, Slider, Title, useScore } from './parts';

/** 1. The page's own layout: results on top with the round score in the middle, all sliders below. */
export default function YourLayout() {
  const calc = useScore();
  return (
    <section className="pv c1" data-level={calc.level} aria-label="Version 1: Your layout, refined">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="c1-top pv-glass">
          <header><h3>Your RI² Transformation</h3><Live /></header>
          <div className="c1-row"><div><Figure at={0} /><Figure at={1} /></div><Dial calc={calc} ticks /><div><Figure at={2} /><Figure at={3} /></div></div>
          <footer><Delta calc={calc} /><Reset calc={calc} /></footer>
        </div>
        <ul>{FACTORS.map((name, i) => <li key={name}><Slider calc={calc} at={i} /></li>)}</ul>
      </PlayInView>
    </section>
  );
}
