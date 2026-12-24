'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AGENTS } from './agents';
import { Caps, Flow, Guards, Head, tone } from './parts';
import { SCENES } from './scenes';

/** 1. Choose an agent; its picture and details fill the space below. */
export function OneAtATime() {
  const [on, setOn] = useState(0), tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const keys = (e: KeyboardEvent) => {
    const to = { ArrowRight: on + 1, ArrowLeft: on - 1, Home: 0, End: AGENTS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = (to + AGENTS.length) % AGENTS.length;
    setOn(next); tabs.current[next]?.focus();
  };
  return (
    <div className="ha1">
      <Head />
      <div className="ha1-tabs" role="tablist" aria-label="Healthcare agents" onKeyDown={keys}>
        {AGENTS.map((a, i) => <button key={a.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`t-${a.id}`} aria-controls={`p-${a.id}`} aria-selected={i === on} tabIndex={i === on ? 0 : -1} style={tone(a)} onClick={() => setOn(i)}>{a.name}</button>)}
      </div>
      <div className="ha1-stage">
        {AGENTS.map((a, i) => {
          const Scene = SCENES[i];
          return (
            <article key={a.id} role="tabpanel" id={`p-${a.id}`} aria-labelledby={`t-${a.id}`} data-on={i === on || undefined} style={tone(a)}>
              <div><p className="ha-eyebrow">{a.eyebrow}</p><h3>{a.name}</h3><p className="sc-lead">{a.lead}</p><Flow a={a} /></div>
              <Scene />
              <Caps a={a} /><Guards a={a} />
            </article>
          );
        })}
      </div>
    </div>
  );
}

/** 2. The words scroll by while one picture stays in view and changes with each agent. */
export function StayingPicture() {
  const [on, setOn] = useState(0), list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setOn(items.indexOf(e.target)); }), { rootMargin: '-45% 0px -54% 0px' });
    items.forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  return (
    <div className="ha2">
      <div className="ha2-side"><Head /><div className="ha2-scenes">{SCENES.map((Scene, i) => <div key={i} data-on={i === on || undefined} style={tone(AGENTS[i])}><Scene /></div>)}</div></div>
      <div className="ha2-list" ref={list}>
        {AGENTS.map((a, i) => {
          const Scene = SCENES[i];
          return <article key={a.id} data-on={i === on || undefined} style={tone(a)}><div className="ha2-small" data-on=""><Scene /></div><p className="ha-eyebrow">{a.eyebrow}</p><h3>{a.name}</h3><p className="sc-lead">{a.lead}</p><Flow a={a} /><div className="ha3-two"><Caps a={a} /><Guards a={a} /></div></article>;
        })}
      </div>
    </div>
  );
}

/** 3. Four plain rows; the one you open shows its picture and details. */
export function OpenRows() {
  const [on, setOn] = useState<number | null>(0);
  return (
    <div className="ha3">
      <Head />
      {AGENTS.map((a, i) => {
        const Scene = SCENES[i];
        return (
          <article key={a.id} data-on={i === on || undefined} style={tone(a)}>
            <h3><button type="button" aria-expanded={i === on} aria-controls={`r-${a.id}`} onClick={() => setOn(i === on ? null : i)}><span>{a.name}</span><small>{a.lead}</small><i aria-hidden="true" /></button></h3>
            <div className="ha3-more" id={`r-${a.id}`}><div><div className="ha3-in"><Scene /><div><p className="ha-eyebrow">{a.eyebrow}</p><Flow a={a} /><div className="ha3-two"><Caps a={a} /><Guards a={a} /></div></div></div></div></div>
          </article>
        );
      })}
    </div>
  );
}
