'use client';

import { useEffect, useRef, useState } from 'react';
import Icon, { type IconName } from '../../../../components/ds/Icon';
import { Heading, Kicker, Lead, More, useIntro } from './shared';

/** Agents from the homepage's Mission Control chart; the tasks are examples. */
const AGENTS = [
  { id: 'sitterson', name: 'Sitterson', role: 'Finance Manager', task: 'Approve a supplier payment' },
  { id: 'holden', name: 'Holden', role: 'IT Operations Manager', task: 'Restart a failing service' },
  { id: 'hadley', name: 'Hadley', role: 'Sales Manager', task: 'Send renewal offers' },
  { id: 'jules', name: 'Jules', role: 'HR Manager', task: 'Update staff records' },
];
const CONTROLS: { name: string; icon: IconName; on: string; off: string }[] = [
  { name: 'Policy enforcement', icon: 'clipboard', on: 'Checked against company policy', off: 'No policy check' },
  { name: 'Enterprise-grade security', icon: 'shield', on: 'Reaches only what it needs', off: 'Can reach any system' },
  { name: 'Explainable AI', icon: 'bulb', on: 'Reason recorded in plain words', off: 'No reason given' },
  { name: 'Human-in-the-loop controls', icon: 'user', on: 'Approved by a person', off: 'Acts on its own' },
  { name: 'Agent traceability', icon: 'route', on: 'Full trail saved', off: 'No trail kept' },
];
const ALL = CONTROLS.map(() => true), NONE = CONTROLS.map(() => false);

/** Version 5. A small governance console: switch the controls and see risk turn into trust. */
export default function V5Console() {
  const [on, setOn] = useState(ALL);
  const [agent, setAgent] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const stop = () => timers.current.forEach((t) => window.clearTimeout(t));
  useIntro(box, () => { setOn(NONE); timers.current = CONTROLS.map((_, i) => window.setTimeout(() => setOn((now) => now.map((v, k) => v || k === i)), 1300 + i * 420)); });
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const count = on.filter(Boolean).length;
  const level = count === 5 ? 'trust' : count >= 3 ? 'part' : 'risk';
  const result = { trust: ['Trusted', 'Every action is checked, explained and recorded.'], part: ['Partly governed', 'Some actions still can’t be checked or explained.'], risk: ['At risk', 'Agents act without enough checks, and you may not find out.'] }[level];
  return (
    <section className="sc-sec nv v5" data-level={level}>
      <div className="sc-wrap">
        <div className="v5-head"><Kicker /><Heading /><Lead /></div>
        <div className="v5-box" ref={box}>
          <div className="v5-agents">
            <h3>AI agents</h3>
            <div role="group" aria-label="Choose an agent">
              {AGENTS.map((a, i) => (
                <button key={a.id} type="button" aria-pressed={i === agent} onClick={() => setAgent(i)}>
                  <img src={`/site/agents/${a.id}.webp`} alt="" width={44} height={44} /><span><strong>{a.name}</strong>{a.role}</span><i aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
          <div className="v5-main">
            <p>{AGENTS[agent].name} wants to</p>
            <h3>{AGENTS[agent].task}</h3>
            <ul>
              {CONTROLS.map((c, i) => (
                <li key={c.name} data-on={on[i]}>
                  <Icon name={c.icon} />
                  <span><strong>{c.name}</strong>{on[i] ? c.on : c.off}</span>
                  <button type="button" role="switch" aria-checked={on[i]} aria-label={c.name} onClick={() => { stop(); setOn(on.map((v, k) => (k === i ? !v : v))); }}><i /></button>
                </li>
              ))}
            </ul>
          </div>
          <div className="v5-result">
            <p>Result</p>
            <strong className="v5-word">{result[0]}</strong>
            <div className="v5-meter" aria-hidden="true">{CONTROLS.map((c, i) => <i key={c.name} data-on={i < count || undefined} />)}</div>
            <p>{count} of 5 controls on</p>
            <p className="v5-say">{result[1]}</p>
            <button type="button" className="sc-btn sc-btn-quiet" onClick={() => { stop(); setOn(count === 5 ? NONE : ALL); }}>{count === 5 ? 'Turn governance off' : 'Turn governance on'}</button>
          </div>
        </div>
        <div className="v5-foot"><p>Example for illustration</p><More /></div>
      </div>
    </section>
  );
}
