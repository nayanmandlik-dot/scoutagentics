'use client';

import './final.css';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Icon, { type IconName } from '../../../../components/ds/Icon';

const CAPABILITIES = ['Explainable AI', 'Human-in-the-loop controls', 'Policy enforcement', 'Agent traceability', 'Enterprise-grade security', 'Swarm intelligence', 'Built on Promise Theory'];

/** The five steps of Scout EIS, in the order used on /feature/eis.html, without and with governance. */
const STEPS: { title: string; icon: IconName; without: string; governed: string }[] = [
  { title: 'Signal Ingestion', icon: 'layers', without: 'Thousands of disconnected alerts from separate tools', governed: 'Every signal captured and normalized in one place' },
  { title: 'AI Correlation Engine', icon: 'nodes', without: 'Teams see the symptoms, but not the cause', governed: 'Related events grouped into one clear incident' },
  { title: 'Impact Analysis', icon: 'target', without: 'No view of which services or users are affected', governed: 'Affected services and users known in real time' },
  { title: 'Predictive Intelligence', icon: 'pulse', without: 'Issues found only after they cause an impact', governed: 'Likely incidents forecast 15–30 minutes ahead' },
  { title: 'Intelligent Prioritization', icon: 'sliders', without: 'Constant firefighting, with everything urgent', governed: 'Ranked by severity, impact and risk, then routed' },
];

/**
 * Homepage "Why Scout". The card starts as AI without governance and turns, row by row, into AI with
 * governance when it scrolls into view. After that the visitor can switch between the two.
 */
export default function WhyScoutFinal() {
  const [governed, setGoverned] = useState(true); // the finished state is in the HTML, for no-JavaScript and reduced motion
  const card = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);

  useEffect(() => {
    const el = card.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < window.innerHeight) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) { setGoverned(false); return; }
      seen.disconnect();
      timer.current = window.setTimeout(() => setGoverned(true), 1500);
    }, { threshold: 0.45 });
    seen.observe(el);
    return () => { seen.disconnect(); window.clearTimeout(timer.current); };
  }, []);

  const choose = (value: boolean) => { window.clearTimeout(timer.current); setGoverned(value); };

  return (
    <section className="sc-sec">
      <div className="sc-wrap wf">
        <div>
          <div data-reveal="">
            <p className="sc-kicker">Why Scout</p>
            <h2>AI without governance creates risk. <span className="sc-tint">AI with governance creates trust.</span></h2>
          </div>
          <div data-reveal="" style={{ '--i': 1 } as CSSProperties}>
            <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>
            <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
            <a className="sc-link" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>
          </div>
          <div className="wf-caps" data-reveal="" style={{ '--i': 2 } as CSSProperties}>
            <h3>Key capabilities</h3>
            <ul>{CAPABILITIES.map((c) => <li key={c} className="sc-tag">{c}</li>)}</ul>
          </div>
        </div>
        <div data-reveal="" style={{ '--i': 1 } as CSSProperties}>
          <div className="sc-card wf-card" ref={card} data-governed={governed}>
            <h3>How Scout EIS works</h3>
            <div className="wf-switch" role="group" aria-label="Compare">
              <button type="button" aria-pressed={!governed} onClick={() => choose(false)}>Without governance</button>
              <button type="button" aria-pressed={governed} onClick={() => choose(true)}>With governance</button>
            </div>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.title} style={{ '--n': i } as CSSProperties}>
                  <span className="sc-chip"><Icon name={s.icon} /></span>
                  <div>
                    <strong>{s.title}</strong>
                    <p className="wf-lines"><span className="wf-bad">{s.without}</span><span className="wf-good">{s.governed}</span></p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
