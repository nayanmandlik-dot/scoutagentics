'use client';

import './testimonial-deck.css';
import { useState } from 'react';

const QUOTES = [
  { quote: 'RI² gave us a single source of truth for reliability. We went from reactive firefighting to proactive prevention.', name: 'James C.', role: 'VP of Engineering, Enterprise Technology Provider', initials: 'JC' },
  { quote: 'Cut our MTTR by 72% in the first month. The ROI was immediate and undeniable.', name: 'Sarah J.', role: 'Head of DevOps, Global Retail Brand', initials: 'SJ' },
  { quote: 'Finally, a metric our executives understand. RI² bridges the gap between engineering and business.', name: 'Maria S.', role: 'CTO, Leading Financial Services Organization', initials: 'MS' },
];

/** Event Intelligence page, "Loved by IT teams worldwide": the quotes as a deck of glass cards. The arrows, or a card behind, bring another to the front. */
export default function TestimonialDeck() {
  const [front, setFront] = useState(0);
  const step = (by: number) => setFront((n) => (n + by + QUOTES.length) % QUOTES.length);

  return (
    <section className="tdeck">
      <div className="container">
        <div className="tdeck-grid">
          <div className="tdeck-head">
            <h2>Loved by IT teams worldwide</h2>
            <div className="tdeck-rating">
              <div className="tdeck-stars" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <i key={i} className="fas fa-star"></i>)}</div>
              <p><b>4.9/5</b> <span>from 500+ reviews</span></p>
            </div>
          </div>
          <div className="tdeck-deck">
            <div className="tdeck-cards" aria-live="polite">
              {QUOTES.map(({ quote, name, role, initials }, i) => {
                const place = (i - front + QUOTES.length) % QUOTES.length;
                return (
                  <figure key={name} className="tdeck-card" data-place={place} aria-hidden={place > 0} onClick={place > 0 ? () => setFront(i) : undefined}>
                    <span className="tdeck-mark" aria-hidden="true">“</span>
                    <blockquote>{quote}</blockquote>
                    <figcaption>
                      <span className="tdeck-initials" aria-hidden="true">{initials}</span>
                      <span><b>{name}</b><span>{role}</span></span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <div className="tdeck-arrows">
              <button type="button" aria-label="Previous" onClick={() => step(-1)}><i className="fas fa-arrow-left" aria-hidden="true"></i></button>
              <button type="button" aria-label="Next" onClick={() => step(1)}><i className="fas fa-arrow-right" aria-hidden="true"></i></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
