'use client';

import './how-it-works.css';
import { useEffect, useRef, useState } from 'react';
import PlayInView from './PlayInView';
import WorkflowPicture from './workflow-pictures';

const STEPS = [
  { icon: 'fa-exchange-alt', title: 'Signal Ingestion', text: 'Collects telemetry from network, apps, cloud, logs, metrics, traces. EIS ingests events from all your monitoring tools, log aggregators, APM platforms, network devices, and cloud services. Every signal is captured and normalized for unified processing.' },
  { icon: 'fa-star', title: 'AI Correlation Engine', text: 'Clusters related events using dependency mapping and topology intelligence. Our AI engine identifies relationships between events across different systems, services, and infrastructure layers. It understands which services depend on each other and how failures cascade.' },
  { icon: 'fa-search-location', title: 'Impact Analysis', text: 'Determines business service and user impact in real time. EIS maps technical events to business services and calculates the blast radius. You instantly know which customers, transactions, or revenue streams are affected by each incident.' },
  { icon: 'fa-user-cog', title: 'Predictive Intelligence', text: 'Detects anomaly patterns and forecasts potential incidents. Machine learning models analyze historical patterns and current trends to predict failures before they occur. Proactive alerts give you time to prevent incidents, not just react to them.' },
  { icon: 'fa-link', title: 'Intelligent Prioritization', text: 'Ranks incidents based on severity, impact, and risk score. EIS automatically prioritizes incidents using business impact, affected users, SLA risk, and historical resolution data. Your team focuses on what matters most, with intelligent routing and escalation.' },
];

/**
 * Event Intelligence page, "How Scout EIS Works". On computers the steps scroll past a picture that stays in
 * view and changes with the step in the middle of the screen. On tablets and phones each step has its own picture.
 */
export default function HowItWorks() {
  const [current, setCurrent] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const steps = [...(list.current?.children ?? [])];
    const middle = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(steps.indexOf(entry.target));
    }, { rootMargin: '-48% 0px -48% 0px' });
    steps.forEach((step) => middle.observe(step));
    return () => middle.disconnect();
  }, []);

  return (
    <section className="eis-works-section ew" aria-labelledby="works-title">
      <PlayInView className="ew-play">
        <svg width="0" height="0" className="ew-defs" aria-hidden="true"><linearGradient id="ew-cyan" x2="1" y2="1"><stop stopColor="#8be9fb" /><stop offset="1" stopColor="#1fa9cc" /></linearGradient></svg>
        <div className="container">
          <div className="ew-split">
            <div>
              <div className="ew-head">
                <p className="ew-badge"><i className="fas fa-building" aria-hidden="true"></i>Platform Architecture</p>
                <h2 id="works-title">How Scout EIS Works</h2>
                <p className="ew-lead">From raw events to intelligent action in five steps</p>
              </div>
              <ol className="ew-steps" ref={list}>
                {STEPS.map((step, i) => (
                  <li key={step.icon} className={i === current ? 'is-current' : undefined}>
                    <p className="ew-number"><span><i className={`fas ${step.icon}`} aria-hidden="true"></i></span>Step {i + 1}</p>
                    <h3>{step.title}</h3>
                    <p className="ew-text">{step.text}</p>
                    <div className="ew-inline"><WorkflowPicture step={i} /></div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="ew-side" aria-hidden="true">
              <div className="ew-screen">
                {STEPS.map((step, i) => <div key={step.icon} className={i === current ? 'ew-frame is-current' : 'ew-frame'}><WorkflowPicture step={i} /></div>)}
                <div className="ew-progress">{STEPS.map((step, i) => <i key={step.icon} className={i <= current ? 'is-done' : undefined} />)}</div>
              </div>
            </div>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
