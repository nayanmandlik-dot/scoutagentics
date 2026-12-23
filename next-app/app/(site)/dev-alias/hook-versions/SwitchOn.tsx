'use client';

import './switch-on.css';
import { useEffect, useRef, useState } from 'react';
import Icon from '../../../../components/ds/Icon';
import { risks } from '../../../../data/home';
import { Demo, Lead, vars } from './parts';

/** Each risk of the homepage beside the capability of the homepage that answers it; x, y and turn are its loose place. */
const ANSWERS = ['Policy enforcement', 'Built on Promise Theory', 'Explainable AI', 'Enterprise-grade security', 'Agent traceability'];
const LOOSE = [[-30, -4, -3], [36, 3, 2.6], [-14, 6, -2.2], [40, -3, 3], [-34, 5, -2.6]];

/** 2. One switch turns the five risks into five capabilities. It turns on by itself once; after that it is the visitor's. */
export default function SwitchOn() {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(true);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (touched || !box.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(([e]) => { clearTimeout(timer); setOn(false); if (e.isIntersecting) timer = setTimeout(() => setOn(true), 2600); }, { threshold: 0.5 });
    seen.observe(box.current);
    return () => { seen.disconnect(); clearTimeout(timer); };
  }, [touched]);
  return (
    <section className="pv k2" data-on={on || undefined} aria-label="Version 2: Flip the switch">
      <div className="sc-wrap k2-two">
        <div><h2>Take <span>Control</span> of Your AI</h2><Lead /><Demo /></div>
        <div ref={box}>
          <div className="k2-top">
            <span>Without governance</span>
            <button type="button" role="switch" aria-checked={on} aria-label="AI governance" onClick={() => { setTouched(true); setOn(!on); }}><i /></button>
            <span>With governance</span>
          </div>
          <ul>
            {risks.map((r, i) => (
              <li key={r.label} style={vars({ '--x': `${LOOSE[i][0]}px`, '--y': `${LOOSE[i][1]}px`, '--t': `${LOOSE[i][2]}deg`, '--i': i })}>
                <div>
                  <p aria-hidden={on}><Icon name={r.icon} />{r.label}</p>
                  <p aria-hidden={!on}><Icon name="check" />{ANSWERS[i]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
