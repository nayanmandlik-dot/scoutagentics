'use client';

import './testimonial-deck.css';
import { useState, type ReactNode } from 'react';

export type Quote = {
  quote: string; name: string; role: string;
  /** Shown in the round picture when there is no photo. */
  initials?: string;
  photo?: string;
  /** Stars this customer gave, shown beside the name. */
  stars?: number;
};

const QUOTES: Quote[] = [
  { quote: 'RI² gave us a single source of truth for reliability. We went from reactive firefighting to proactive prevention.', name: 'James C.', role: 'VP of Engineering, Enterprise Technology Provider', initials: 'JC' },
  { quote: 'Cut our MTTR by 72% in the first month. The ROI was immediate and undeniable.', name: 'Sarah J.', role: 'Head of DevOps, Global Retail Brand', initials: 'SJ' },
  { quote: 'Finally, a metric our executives understand. RI² bridges the gap between engineering and business.', name: 'Maria S.', role: 'CTO, Leading Financial Services Organization', initials: 'MS' },
];

const Rating = () => (
  <div className="tdeck-rating">
    <div className="tdeck-stars" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <i key={i} className="fas fa-star"></i>)}</div>
    <p><b>4.9/5</b> <span>from 500+ reviews</span></p>
  </div>
);

/** Customer quotes as a deck of glass cards. The arrows, or a card behind, bring another to the front. The defaults are the Event Intelligence page's "Loved by IT teams worldwide". */
export default function TestimonialDeck({ quotes = QUOTES, title = 'Loved by IT teams worldwide', aside = <Rating />, id }: { quotes?: Quote[]; title?: string; aside?: ReactNode; id?: string }) {
  const [front, setFront] = useState(0);
  const step = (by: number) => setFront((n) => (n + by + quotes.length) % quotes.length);

  return (
    <section className="tdeck" id={id}>
      <div className="container">
        <div className="tdeck-grid">
          <div className="tdeck-head">
            <h2>{title}</h2>
            {aside}
          </div>
          <div className="tdeck-deck">
            <div className="tdeck-cards" aria-live="polite">
              {quotes.map(({ quote, name, role, initials, photo, stars }, i) => {
                const place = Math.min(2, (i - front + quotes.length) % quotes.length); // three cards show, the rest wait behind the last
                return (
                  <figure key={name} className="tdeck-card" data-long={quote.length > 160 || undefined} data-place={place} aria-hidden={place > 0} onClick={place > 0 ? () => setFront(i) : undefined}>
                    <span className="tdeck-mark" aria-hidden="true">“</span>
                    <blockquote>{quote}</blockquote>
                    <figcaption>
                      {photo ? <img className="tdeck-photo" src={photo} alt="" width={54} height={54} loading="lazy" /> : <span className="tdeck-initials" aria-hidden="true">{initials}</span>}
                      <span><b>{name}</b><span>{role}</span></span>
                      {stars && <span className="tdeck-given" role="img" aria-label={`${stars} out of 5 stars`}>{Array.from({ length: stars }, (_, n) => <i key={n} className="fas fa-star"></i>)}</span>}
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
