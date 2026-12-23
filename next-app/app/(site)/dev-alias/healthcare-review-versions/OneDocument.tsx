'use client';

import { useEffect, useRef, useState } from 'react';
import { Copy, LABEL, STEPS } from './parts';

/** 1. One document changes as it passes through the four steps. Choose a step, or watch it move by itself. */
export default function OneDocument() {
  const [step, setStep] = useState(0), [auto, setAuto] = useState(true), box = useRef<HTMLDivElement>(null), [held, setHeld] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!auto || held || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seen = false;
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.3 });
    view.observe(el);
    const timer = setInterval(() => { if (seen) setStep((s) => (s + 1) % STEPS.length); }, 3000);
    return () => { clearInterval(timer); view.disconnect(); };
  }, [auto, held]);
  return (
    <div className="hr1">
      <Copy />
      <div className="hr1-show" ref={box} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        <h3>{LABEL}</h3>
        <svg viewBox="0 0 300 360" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" data-step={step + 1} aria-hidden="true">
          <circle cx="150" cy="180" r="146" className="hr1-glow" />
          <g className="hr1-from"><path d="M8 118h50M2 168h56M8 218h50" pathLength={1} /><circle cx="8" cy="118" r="5" /><circle cx="2" cy="168" r="5" /><circle cx="8" cy="218" r="5" /></g>
          <path d="M76 64h108l44 44v174a14 14 0 0 1-14 14H76a14 14 0 0 1-14-14V78a14 14 0 0 1 14-14z" className="hr1-paper" />
          <path d="M184 64v44h44" />
          <g className="hr1-lines">{[[88, 74], [128, 112], [160, 112], [192, 84], [224, 112], [256, 58]].map(([y, w], i) => <path key={y} d={`M90 ${y + 8}h${w}`} pathLength={1} className={i === 2 ? 'hr1-unsure' : ''} style={{ transitionDelay: `${0.25 + i * 0.12}s` }} />)}</g>
          <g className="hr1-flag"><circle cx="228" cy="168" r="17" /><path d="M228 160v9M228 176v.1" /></g>
          <g className="hr1-sign"><circle cx="226" cy="284" r="40" /><circle cx="226" cy="274" r="9.500" /><path d="M208 302c2-11 9-15 18-15s16 4 18 15" /><circle cx="256" cy="312" r="15" className="hr1-ok" /><path d="m249 312 5 5 9-10" className="hr1-tick" /></g>
        </svg>
        <ol>{STEPS.map((s, i) => <li key={s.text}><button type="button" aria-pressed={i === step} onClick={() => { setStep(i); setAuto(false); }}><b>{i + 1}</b>{s.text}</button></li>)}</ol>
      </div>
    </div>
  );
}
