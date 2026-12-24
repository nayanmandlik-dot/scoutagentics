'use client';

import { useState } from 'react';
import { testimonials } from './quotes';
import { Face, Person, Title, vars } from './parts';

/** Wireframe 1. One quote at a time; choose a face to hear from that client. */
export default function C1Voice() {
  const [on, setOn] = useState(0);
  return (
    <div className="c1">
      <Title />
      <div className="c1-stage" aria-live="polite">
        {testimonials.map((t, n) => (
          <figure key={t.name} data-on={n === on || undefined}>
            <blockquote>{`“${t.quote}”`.split(' ').map((w, i) => <span key={i} style={vars({ '--w': i })}>{w} </span>)}</blockquote>
            <figcaption><Person {...t} /></figcaption>
          </figure>
        ))}
      </div>
      <div className="c1-faces" role="group" aria-label="Choose a client">
        {testimonials.map((t, n) => <button key={t.name} type="button" aria-label={t.name} aria-pressed={n === on} onClick={() => setOn(n)}><Face {...t} /></button>)}
      </div>
    </div>
  );
}
