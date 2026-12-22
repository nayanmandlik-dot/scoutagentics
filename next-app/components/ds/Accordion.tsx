'use client';

import { useId, useState } from 'react';
import Icon from './Icon';

/** One item open at a time; the first starts open. */
export default function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const id = useId();
  const [open, setOpen] = useState(0);
  return (
    <div className="sc-acc">
      {items.map((item, i) => (
        <div key={item.question} className="sc-acc-item" data-open={open === i}>
          <h3>
            <button type="button" id={`${id}-q${i}`} aria-expanded={open === i} aria-controls={`${id}-a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              {item.question}
              <span className="sc-acc-mark"><Icon name="chevron" /></span>
            </button>
          </h3>
          <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} className="sc-acc-panel"><div><p>{item.answer}</p></div></div>
        </div>
      ))}
    </div>
  );
}
