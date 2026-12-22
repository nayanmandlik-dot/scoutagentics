'use client';

import { useRef, useState } from 'react';
import Icon, { type IconName } from '../../../../components/ds/Icon';
import { Heading, Kicker, Lead, More, useIntro, vars } from './shared';

const ACTIONS: { icon: IconName; action: string; bad: string; badTag: string; good: string; goodTag: string }[] = [
  { icon: 'folder', action: 'Shared a customer file', bad: 'Left the company, with no alert', badTag: 'Exposed', good: 'Stopped by the data policy', goodTag: 'Secured' },
  { icon: 'clipboard', action: 'Approved an invoice', bad: 'No reason was recorded', badTag: 'Unexplained', good: 'Reason and source are shown', goodTag: 'Explained' },
  { icon: 'sliders', action: 'Changed a server setting', bad: 'Nobody was asked first', badTag: 'Unchecked', good: 'Approved by a person first', goodTag: 'Approved' },
  { icon: 'user', action: 'Answered a customer', bad: 'The answer can’t be traced', badTag: 'Untraced', good: 'Traced back to its source', goodTag: 'Traced' },
  { icon: 'nodes', action: 'Started a new agent', bad: 'It isn’t on any list', badTag: 'Unknown', good: 'Registered, with an owner', goodTag: 'Registered' },
];

function Pane({ good }: { good?: boolean }) {
  return (
    <div className={good ? 'v1-pane v1-good' : 'v1-pane v1-bad'}>
      <h3>{good ? 'With governance' : 'Without governance'}</h3>
      <ul>
        {ACTIONS.map((a) => (
          <li key={a.action}>
            <Icon name={a.icon} />
            <div><strong>{a.action}</strong><p>{good ? a.good : a.bad}</p></div>
            <span>{good ? a.goodTag : a.badTag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Version 1. The same five agent actions on both sides of a divider the visitor can move. */
export default function V1Split() {
  const [share, setShare] = useState(50);
  const [dragging, setDragging] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  useIntro(stage, () => { setShare(66); window.setTimeout(() => setShare(40), 1300); });
  const move = (x: number) => {
    const box = stage.current!.getBoundingClientRect();
    setShare(Math.round(Math.min(68, Math.max(32, ((x - box.left) / box.width) * 100))));
  };
  return (
    <section className="sc-sec nv v1">
      <div className="sc-wrap">
        <Kicker />
        <div className="nv-head"><Heading /><div><Lead /><More /></div></div>
        <div className="v1-stage" ref={stage} style={vars({ '--share': `${share}%` })} data-drag={dragging || undefined}>
          <Pane />
          <Pane good />
          <div
            className="v1-handle" role="slider" tabIndex={0} aria-label="Move the divider between without and with governance" aria-valuemin={32} aria-valuemax={68} aria-valuenow={share}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDragging(true); }}
            onPointerMove={(e) => { if (dragging) move(e.clientX); }}
            onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)}
            onKeyDown={(e) => { const by = { ArrowLeft: -4, ArrowRight: 4 }[e.key]; if (by) { e.preventDefault(); setShare(Math.min(68, Math.max(32, share + by))); } }}
          ><i><Icon name="arrow" /><Icon name="arrow" /></i></div>
        </div>
      </div>
    </section>
  );
}
