'use client';

import './file-journey.css';
import { useState } from 'react';
import PlayInView from '../../../../components/eis/PlayInView';
import { Badge, Buttons, CODE, Lead, Points, Tokens, vars } from './parts';

const STEPS = [
  { name: 'Analyze', text: 'Code, structures, and data links' },
  { name: 'Mask', text: 'Sensitive company information removed first' },
  { name: 'Explain', text: 'Documentation in plain language' },
  { name: 'Review', text: 'Humans in the loop' },
];

/** 4. The headline stands on both sides of one file. The file is analyzed, masked, explained and reviewed, step by step. */
export default function FileJourney() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  return (
    <section className="rv r4" aria-label="Version 4: One file's journey">
      <PlayInView className="sc-wrap rv-play">
        <div className="r4-main">
          <div className="r4-left"><Badge /><h2>Understand your mainframe applications</h2><Lead /></div>
          <div className="r4-stage" data-step={step} aria-hidden="true">
            <span className="r4-halo" />
            <span className="r4-back" /><span className="r4-back" />
            <div className="r4-sheet">
              <p className="rv-mono"><i />{step < 2 ? 'PAYROLL.cbl' : 'PAYROLL, explained'}</p>
              <ol className="r4-code rv-mono">{CODE.map((l, i) => <li key={i} style={vars({ '--in': l.indent ? 1 : 0, '--i': i })}><Tokens line={l} /></li>)}</ol>
              <ol className="r4-plain">{CODE.map((l, i) => <li key={i} style={vars({ '--in': l.indent ? 1 : 0, '--i': i })}>{l.plain}</li>)}</ol>
              <span className="r4-scan" />
            </div>
            <span className="r4-ok"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 25l8.500 8.500L36.500 16" pathLength={100} /></svg></span>
          </div>
          <div className="r4-right"><h2><span>Modernize with confidence.</span></h2><Points /><Buttons /></div>
        </div>
        <ol className="r4-steps" data-auto={auto || undefined}>
          {STEPS.map((s, i) => (
            <li key={s.name}>
              <button type="button" aria-pressed={i === step} data-done={i < step || undefined} onClick={() => { setStep(i); setAuto(false); }}>
                <i aria-hidden="true"><i onAnimationEnd={() => setStep((i + 1) % STEPS.length)} /></i>
                <b>{s.name}</b><span>{s.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </PlayInView>
    </section>
  );
}
