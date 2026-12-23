'use client';

import { Children, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import './agent-tabs.css';

type Props = { agents: { id: string; name: string; color: string }[]; children: ReactNode };

/** Healthcare page, "Four purpose-built AI agents": agent names in a row, with one card (a child, in the same order) shown at a time. */
export default function AgentTabs({ agents, children }: Props) {
  const [on, setOn] = useState(0), tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // An address that ends in a card's name, such as #aria, opens that card and goes to it.
  useEffect(() => {
    let frame = 0;
    const open = () => {
      const i = agents.findIndex((a) => `#${a.id}` === location.hash);
      if (i < 0) return;
      setOn(i);
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => document.getElementById(agents[i].id)?.scrollIntoView()); }); // once it is showing
    };
    frame = requestAnimationFrame(open);
    window.addEventListener('hashchange', open);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('hashchange', open); };
  }, [agents]);

  const keys = (e: KeyboardEvent) => {
    const to = { ArrowRight: on + 1, ArrowLeft: on - 1, Home: 0, End: agents.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = (to + agents.length) % agents.length;
    setOn(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="hct-tabs" role="tablist" aria-label="Healthcare agents" onKeyDown={keys}>
        {agents.map((a, i) => (
          <button key={a.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${a.id}`} aria-controls={`panel-${a.id}`} aria-selected={i === on} tabIndex={i === on ? 0 : -1} style={{ '--c': a.color } as CSSProperties} onClick={() => setOn(i)}>{a.name}</button>
        ))}
      </div>
      <div className="hct-cards">
        {Children.toArray(children).map((card, i) => <div key={agents[i].id} role="tabpanel" id={`panel-${agents[i].id}`} aria-labelledby={`tab-${agents[i].id}`} data-on={i === on || undefined}>{card}</div>)}
      </div>
    </>
  );
}
