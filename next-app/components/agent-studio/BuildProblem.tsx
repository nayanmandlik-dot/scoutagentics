'use client';

import './build-problem.css';
import { useId, useState, type PointerEvent } from 'react';
import { FieldArt, GateArt, SilosArt } from './iso';

const PANELS = [
  { title: 'Built in silos', text: 'Every team spins up its own agent with its own tools. No shared standards, no reuse — just sprawl.', stat: '94%', label: 'of execs concerned about agent sprawl', Art: SilosArt },
  { title: 'Locked to engineers', text: 'If it takes a developer to ship an agent, most good ideas never leave the backlog.', stat: '40%', label: 'of agentic projects fail by 2027', Art: GateArt },
  { title: 'Ungoverned from birth', text: 'Agents reach production with no guardrails, no traceability, and no one who owns them.', stat: '50%', label: 'of agents in production go unmonitored', Art: FieldArt },
];

/** Agent Studio "The build problem" section: three panels, one open at a time (hover, tap or keyboard). */
export default function BuildProblem() {
  const id = useId();
  const [open, setOpen] = useState(0);
  return (
    <section className="bp" aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="bp-head">
          <p className="bp-eyebrow">The build problem</p>
          <h2 id={`${id}-title`}>Your teams are already building agents. <span>Just not safely.</span></h2>
          <p className="bp-lead">The demand to build is everywhere. The safe, standard way to build isn&apos;t — and the gap is filling up with sprawl.</p>
        </div>
        <div className="bp-panels" data-open={open}>
          {PANELS.map(({ title, text, stat, label, Art }, i) => (
            <div
              key={title}
              className={`bp-panel${open === i ? ' is-open' : ''}`}
              onPointerEnter={(e: PointerEvent) => { if (e.pointerType === 'mouse') setOpen(i); }}
            >
              <div className="bp-art"><Art /></div>
              <p className="bp-stat"><b>{stat}</b> <span>{label}</span></p>
              <div className="bp-copy">
                <h3>
                  <button type="button" aria-expanded={open === i} aria-controls={`${id}-${i}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>{title}</button>
                </h3>
                <p id={`${id}-${i}`} className="bp-text">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
