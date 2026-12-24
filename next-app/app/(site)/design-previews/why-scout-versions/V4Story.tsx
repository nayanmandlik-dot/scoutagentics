'use client';

import { useRef, useState } from 'react';
import Icon, { type IconName } from '../../../../components/ds/Icon';
import { Heading, Kicker, Lead, More, vars } from './shared';

const STORY: { beat: string; bad: string; good: string; badIcon: IconName; goodIcon: IconName; path: string }[] = [
  { beat: 'A team builds a new agent', bad: 'Nobody else knows it exists.', good: 'It is registered, with a named owner.', badIcon: 'eyeOff', goodIcon: 'user', path: 'M0 50C60 50 90 42 130 46S180 50 200 50S270 58 310 54S370 50 400 50' },
  { beat: 'It connects to company data', bad: 'It can reach everything.', good: 'It reaches only what policy allows.', badIcon: 'unlock', goodIcon: 'shield', path: 'M0 50C40 50 70 26 110 32S160 50 200 50S260 76 300 68S360 50 400 50' },
  { beat: 'It makes its first decision', bad: 'No one can explain why.', good: 'The reason is recorded in plain words.', badIcon: 'shuffle', goodIcon: 'bulb', path: 'M0 50C30 50 50 14 90 20S120 82 150 74S180 50 200 50S240 14 280 24S320 84 350 74S380 50 400 50' },
  { beat: 'It wants to make a big change', bad: 'It goes ahead on its own.', good: 'A person approves it first.', badIcon: 'bolt', goodIcon: 'check', path: 'M0 50C24 50 36 4 66 10S86 94 116 88S140 8 164 18S190 50 200 50S226 96 250 88S272 6 300 12S330 92 356 82S386 50 400 50' },
  { beat: 'Someone asks what happened', bad: 'There is no answer.', good: 'The full trail is ready.', badIcon: 'alert', goodIcon: 'route', path: 'M0 50C18 50 26 0 50 6S68 98 92 94S112 2 136 8S160 92 176 80S194 50 200 50S222 2 244 8S262 98 286 92S304 40 318 44' },
];

/** Version 4. One agent's story, told sideways on two lanes: the upper one frays, the lower one stays straight. */
export default function V4Story() {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ part: 0, start: true, end: false });
  const go = (dir: number) => { const el = track.current!; el.scrollBy({ left: dir * el.querySelector('li')!.offsetWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const update = () => { const el = track.current!; const max = el.scrollWidth - el.clientWidth; setAt({ part: max > 0 ? el.scrollLeft / max : 1, start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 }); };
  return (
    <section className="sc-sec nv v4">
      <div className="sc-wrap">
        <Kicker />
        <div className="nv-head"><Heading /><div><Lead /><More /></div></div>
        <div className="v4-bar">
          <p>One agent, two ways it can go</p>
          <span aria-hidden="true"><i style={{ transform: `scaleX(${0.2 + at.part * 0.8})` }} /></span>
          <button type="button" className="sc-icon-btn" aria-label="Previous part of the story" disabled={at.start} onClick={() => go(-1)}><Icon name="arrow" /></button>
          <button type="button" className="sc-icon-btn" aria-label="Next part of the story" disabled={at.end} onClick={() => go(1)}><Icon name="arrow" /></button>
        </div>
      </div>
      <div className="v4-track" ref={track} onScroll={update} tabIndex={0} role="region" aria-label="One agent’s story, scrolls sideways">
        <ol>
          {STORY.map((s, i) => (
            <li key={s.beat} style={vars({ '--i': i })}>
              <div className="v4-text v4-bad">{i === 0 && <strong>Without governance</strong>}<p>{s.bad}</p></div>
              <div className="v4-lane v4-lane-bad"><svg viewBox="0 0 400 100" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d={s.path} /><path className="v4-run" pathLength="100" d={s.path} /></svg><span><Icon name={s.badIcon} /></span></div>
              <h3>{s.beat}</h3>
              <div className="v4-lane v4-lane-good"><i aria-hidden="true" /><span><Icon name={s.goodIcon} /></span></div>
              <div className="v4-text v4-good">{i === 0 && <strong>With governance</strong>}<p>{s.good}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
