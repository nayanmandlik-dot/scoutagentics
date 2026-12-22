'use client';

import './control-check.css';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from '../ds/Icon';
import { GovernArt } from './Lifecycle';

const CONTROLS = ['Explainable AI', 'Human-in-the-loop controls', 'Policy enforcement', 'Agent traceability', 'Enterprise-grade security', 'Swarm intelligence', 'Built on Promise Theory'];
const NUMBERS = [
  { value: '90', label: 'Customizable subagents' },
  { value: '110', label: 'Capabilities' },
  { value: '20', label: 'Supervisory platform agents your agents join' },
];

type Props = { eyebrow?: string; title?: ReactNode; lead?: ReactNode; controls?: string[]; numbers?: { value: string; label: string }[] };

/**
 * A governed agent whose controls tick on once, when the list is first seen, beside the text.
 * Shared by Agent Studio (the defaults) and Mission Control.
 */
export default function ControlCheck({
  eyebrow = 'Governed by default',
  title = <>Build agents you can <span>actually trust.</span></>,
  lead = 'Governance isn\'t bolted on at the end. Every agent you design in the Studio is explainable, accountable, and under policy — from day one.',
  controls = CONTROLS,
  numbers = NUMBERS,
}: Props) {
  const list = useRef<HTMLUListElement>(null);
  // Without JavaScript the controls are simply shown as on.
  const [state, setState] = useState<'on' | 'waiting' | 'ticking'>('on');

  useEffect(() => {
    const element = list.current;
    if (!element || element.getBoundingClientRect().top < window.innerHeight) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setState('ticking');
        observer.disconnect();
      } else setState('waiting');
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="gc" aria-labelledby="governed-title">
      <div className="container">
        <div className="gc-layout">
          <div className="gc-check">
            <div className="gc-art"><GovernArt /></div>
            <ul ref={list} className={`gc-controls is-${state}`}>
              {controls.map((control, i) => (
                <li key={control}>{control}<span className="gc-tick" style={{ animationDelay: `${0.2 + i * 0.3}s` }}><Icon name="check" /></span></li>
              ))}
            </ul>
          </div>
          <div className="gc-copy">
            <p className="gc-eyebrow">{eyebrow}</p>
            <h2 id="governed-title">{title}</h2>
            <p className="gc-lead">{lead}</p>
            {numbers.length > 0 && (
              <ul className="gc-numbers">
                {numbers.map(({ value, label }) => <li key={value}><b>{value}</b> <span>{label}</span></li>)}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
