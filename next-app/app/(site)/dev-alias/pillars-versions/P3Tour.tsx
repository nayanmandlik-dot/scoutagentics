'use client';

import { useState, type ReactNode } from 'react';
import { DeployArt, GovernArt } from '../../../../components/agent-studio/Lifecycle';
import WorkflowPicture from '../../../../components/eis/workflow-pictures';
import { BuildArt, Copy, DesignArt, EIS, STAGE_STEPS, STUDIO, type Product } from './parts';

const TOURS: { of: Product; steps: { title: string; text: string; art: ReactNode }[] }[] = [
  { of: STUDIO, steps: STAGE_STEPS.map((s, i) => ({ ...s, art: [<DesignArt key="d" />, <BuildArt key="b" />, <DeployArt key="p" />, <GovernArt key="g" />][i] })) },
  {
    of: EIS, steps: [
      { title: 'Signal Ingestion', text: 'Every signal is captured and normalized for unified processing.' },
      { title: 'AI Correlation Engine', text: 'Clusters related events using dependency mapping and topology intelligence.' },
      { title: 'Impact Analysis', text: 'Determines business service and user impact in real time.' },
      { title: 'Predictive Intelligence', text: 'Detects anomaly patterns and forecasts potential incidents.' },
      { title: 'Intelligent Prioritization', text: 'Ranks incidents based on severity, impact, and risk score.' },
    ].map((s, i) => ({ ...s, art: <WorkflowPicture step={i} /> })),
  },
];

/** Version 3. A guided tour: choose a product, then walk through its real steps. */
export default function P3Tour() {
  const [at, setAt] = useState({ product: 0, step: 0 });
  const { of, steps } = TOURS[at.product];
  return (
    <div className="p3">
      <svg width="0" height="0" className="ew-defs" aria-hidden="true"><linearGradient id="ew-cyan" x2="1" y2="1"><stop stopColor="#8be9fb" /><stop offset="1" stopColor="#1fa9cc" /></linearGradient></svg>
      <div className="p3-pick" role="group" aria-label="Choose a product" data-at={at.product}>
        {TOURS.map((t, i) => <button key={t.of.title} type="button" aria-pressed={at.product === i} onClick={() => setAt({ product: i, step: 0 })}>{t.of.title}</button>)}
      </div>
      <div className="sc-card p3-stage">
        <div className="p3-text" key={of.title}><Copy of={of} /></div>
        <div className="p3-side">
          <div className="p3-screen pv-art" key={`${at.product}${at.step}`}>{steps[at.step].art}</div>
          <ol className="p3-steps" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
            {steps.map((s, i) => <li key={s.title}><button type="button" aria-current={at.step === i ? 'step' : undefined} onClick={() => setAt({ ...at, step: i })}><span>{s.title}</span></button></li>)}
          </ol>
          <p className="p3-note" aria-live="polite"><strong>{steps[at.step].title}.</strong> {steps[at.step].text}</p>
        </div>
      </div>
    </div>
  );
}
