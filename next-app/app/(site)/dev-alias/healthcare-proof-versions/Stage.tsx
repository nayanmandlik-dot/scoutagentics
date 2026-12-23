'use client';

import { useState } from 'react';
import Icon from '../../../../components/ds/Icon';
import { STORIES } from './stories';

/** One large picture that melts into the background, with the chosen story on top of it and the three stories to choose from below. */
export default function Stage() {
  const [on, setOn] = useState(0);
  return (
    <>
      <div className="hp-stage">
        <div className="hp-pics">{STORIES.map((s, i) => <img key={s.href} src={s.image} alt="" width={1200} height={800} loading="lazy" data-on={i === on || undefined} />)}</div>
        <div className="hp-panels">
          {STORIES.map((s, i) => (
            <div key={s.href} className="hp-panel" data-on={i === on || undefined}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a className="sc-link" href={s.href}>Read the full story<Icon name="arrow" /></a>
            </div>
          ))}
        </div>
      </div>
      <div className="hp-rail" role="group" aria-label="Choose a case study">
        {STORIES.map((s, i) => <button key={s.href} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{s.title}</button>)}
      </div>
    </>
  );
}
