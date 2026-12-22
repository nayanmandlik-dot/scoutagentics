'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '../../../../components/ds/Icon';
import { testimonials } from './quotes';
import { Face, Person, Title } from './parts';

/** Wireframe 2. A single row of quotes that glides sideways with the arrows, a swipe or the keyboard. */
export default function C2Row() {
  const row = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });
  const check = () => {
    const el = row.current;
    if (el) setEnds({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => {
    if (!row.current) return;
    const size = new ResizeObserver(check);
    size.observe(row.current);
    return () => size.disconnect();
  }, []);
  const go = (way: number) => {
    const el = row.current, item = el?.children[1] as HTMLElement | undefined, first = el?.children[0] as HTMLElement | undefined;
    if (el && item && first) el.scrollBy({ left: way * (item.offsetLeft - first.offsetLeft), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <div className="c2">
      <div className="c2-head">
        <Title />
        <div>
          <button type="button" className="sc-icon-btn c2-back" aria-label="Previous client" aria-disabled={ends.start} onClick={() => go(-1)}><Icon name="arrow" /></button>
          <button type="button" className="sc-icon-btn" aria-label="Next client" aria-disabled={ends.end} onClick={() => go(1)}><Icon name="arrow" /></button>
        </div>
      </div>
      <ul ref={row} onScroll={check} tabIndex={0} aria-label="Client quotes">
        {testimonials.map((t) => <li key={t.name}><figure><figcaption><Face {...t} /><Person {...t} /></figcaption><blockquote>“{t.quote}”</blockquote></figure></li>)}
      </ul>
    </div>
  );
}
