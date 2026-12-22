'use client';

import { Fragment, useCallback, useEffect, useRef } from 'react';
import { useHydrated } from '../../lib/use-hydrated';

const GAP = 20;
const AUTOPLAY_MS = 3000;

const quotes = (metric: string) => [
  { quote: `"${metric} gave us a single source of truth for reliability. We went from reactive firefighting to proactive prevention."`, name: 'Sarah Chen', role: 'VP Engineering, TechCorp' },
  { quote: '"Cut our MTTR by 72% in the first month. The ROI was immediate and undeniable."', name: 'Michael Rodriguez', role: 'DevOps Lead, DataFlow' },
  { quote: `"Finally, a metric our executives understand. ${metric} bridges the gap between engineering and business."`, name: 'Jennifer Park', role: 'CTO, CloudScale' },
];

type Props = {
  /** Heading, one entry per line. */
  heading: string[];
  /** Name of the score used in the quotes. */
  metric?: 'RPI' | 'RI²';
};

/** Rating and an endless slider of customer quotes. */
export default function SolutionTestimonials({ heading, metric = 'RPI' }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const hydrated = useHydrated();
  const cards = [...quotes(metric), ...quotes(metric)];
  // A copy on each side of the real cards lets the slider loop without a visible jump.
  const shown = hydrated ? [...cards, ...cards, ...cards] : cards;

  const cardWidth = () => {
    const card = track.current?.querySelector<HTMLElement>('.testimonial-card');
    return card ? card.offsetWidth + GAP : 0;
  };
  const step = useCallback((direction: number) => track.current?.scrollBy({ left: direction * cardWidth(), behavior: 'smooth' }), []);
  const stop = useCallback(() => clearInterval(timer.current), []);
  const play = useCallback(() => {
    clearInterval(timer.current);
    timer.current = setInterval(() => step(1), AUTOPLAY_MS);
  }, [step]);

  useEffect(() => {
    const el = track.current;
    if (!hydrated || !el) return;
    const loop = () => cardWidth() * cards.length;
    const centre = () => { el.scrollLeft = loop(); };
    const wrap = () => {
      if (el.scrollLeft < cardWidth()) el.scrollLeft += loop();
      else if (el.scrollLeft > loop() * 2 - cardWidth()) el.scrollLeft -= loop();
    };
    const frame = requestAnimationFrame(centre);
    window.addEventListener('load', centre);
    window.addEventListener('resize', centre, { passive: true });
    el.addEventListener('scroll', wrap, { passive: true });
    play();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('load', centre);
      window.removeEventListener('resize', centre);
      el.removeEventListener('scroll', wrap);
      stop();
    };
  }, [hydrated, cards.length, play, stop]);

  const move = (direction: number) => { step(direction); play(); };

  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="testimonials-section-title">{heading.map((line, i) => <Fragment key={line}>{i > 0 && <br />}{line}</Fragment>)}</h2>
        <div className="testimonials-rating">
          <div className="rating-stars-display">
            {[1, 2, 3, 4, 5].map((star) => <Fragment key={star}><i className="fas fa-star" aria-hidden="true"></i>{' '}</Fragment>)}
          </div>
          <span className="rating-text">4.9/5 from 500+ reviews</span>
        </div>
      </div>
      <div className="container">
        <div className="testimonials-slider-wrapper">
          <button className="testimonial-nav-btn testimonial-prev" aria-label="Previous" onClick={() => move(-1)}><i className="fas fa-arrow-left"></i></button>
          <div className="testimonials-track-clip">
            <div ref={track} className="testimonials-track" id="testimonialsTrack" onMouseEnter={stop} onMouseLeave={play}>
              {shown.map((card, i) => (
                <div key={i} className="testimonial-card">
                  <p className="testimonial-quote">{card.quote}</p>
                  <div className="testimonial-author">
                    <div className="testimonial-name">{card.name}</div>
                    <div className="testimonial-title">{card.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="testimonial-nav-btn testimonial-next" aria-label="Next" onClick={() => move(1)}><i className="fas fa-arrow-right"></i></button>
        </div>
      </div>
    </section>
  );
}
