'use client';

import './lit-words.css';
import { useRef, type PointerEvent } from 'react';
import DemoButton from '../../../../components/ds/DemoButton';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import { Lead } from './parts';

/** 3. Only words, very large. A light runs through them; with a mouse the visitor holds the light. */
export default function LitWords() {
  const box = useRef<HTMLElement>(null);
  const move = (e: PointerEvent) => {
    const title = box.current?.querySelector('h2');
    if (!title || !box.current || e.pointerType !== 'mouse') return;
    const r = title.getBoundingClientRect();
    box.current.dataset.held = '';
    title.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    title.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };
  const leave = () => { if (box.current) delete box.current.dataset.held; const t = box.current?.querySelector('h2'); t?.style.removeProperty('--mx'); t?.style.removeProperty('--my'); };
  return (
    <section className="pv k3" ref={box} onPointerMove={move} onPointerLeave={leave} aria-label="Version 3: Words in light">
      <PlayInView className="sc-wrap pv-play">
        <h2>Take Control<br />of Your AI</h2>
        <DemoButton className="k3-round">
          <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="97" /></svg>
          <span>Schedule<br />a Demo</span><Icon name="arrow" />
        </DemoButton>
        <Lead />
      </PlayInView>
    </section>
  );
}
