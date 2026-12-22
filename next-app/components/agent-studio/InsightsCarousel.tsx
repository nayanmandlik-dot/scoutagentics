'use client';

import { useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import Icon from '../ds/Icon';

export type Article = {
  href: string; title: string; text: string; category: string; date: string; readingTime: string; author: string; avatar: string;
  image: { src: string; srcSet?: string; alt: string };
};

/** One card in front, the rest angled behind it. Arrows, a click on a side card, or a swipe brings the next one forward. */
export default function InsightsCarousel({ articles }: { articles: Article[] }) {
  const count = articles.length;
  const [current, setCurrent] = useState(0);
  const touchX = useRef<number | null>(null);
  const go = (index: number) => setCurrent((index + count) % count);

  const place = (index: number) => {
    const steps = (index - current + count) % count;
    return steps > count / 2 ? steps - count : steps;
  };
  const onCardClick = (event: MouseEvent, index: number) => {
    if (index === current) return;
    event.preventDefault();
    setCurrent(index);
  };
  const onTouchEnd = (event: TouchEvent) => {
    const moved = touchX.current === null ? 0 : event.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(moved) > 45) go(current + (moved < 0 ? 1 : -1));
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Articles">
      <div className="in-stage" onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }} onTouchEnd={onTouchEnd}>
        {articles.map((a, i) => {
          const front = i === current;
          return (
            <a key={a.href} href={a.href} className="in-item" data-place={place(i)} tabIndex={front ? undefined : -1} aria-hidden={!front} draggable={false} onClick={(e) => onCardClick(e, i)}>
              <span className="in-media"><img src={a.image.src} srcSet={a.image.srcSet} sizes="(max-width: 700px) 310px, 680px" alt={a.image.alt} width={1024} height={576} loading="lazy" decoding="async" draggable={false} /></span>
              <span className="in-copy">
                <span className="in-tag">{a.category}</span>
                <h3>{a.title}</h3>
                <span className="in-text">{a.text}</span>
                <span className="in-by">
                  <img src={a.avatar} alt="" width={44} height={44} loading="lazy" />
                  <span><b>{a.author}</b><span className="in-meta"><span>{a.date}</span><span>{a.readingTime}</span></span></span>
                </span>
              </span>
            </a>
          );
        })}
      </div>
      <div className="in-controls">
        <button type="button" className="in-arrow in-prev" aria-label="Previous article" onClick={() => go(current - 1)}><Icon name="arrow" /></button>
        <span className="in-dots" aria-hidden="true">{articles.map((a, i) => <i key={a.href} className={i === current ? 'is-on' : undefined} />)}</span>
        <button type="button" className="in-arrow" aria-label="Next article" onClick={() => go(current + 1)}><Icon name="arrow" /></button>
        <span className="in-status" role="status">{`Article ${current + 1} of ${count}: ${articles[current].title}`}</span>
      </div>
      <p className="in-more"><a href="/blog/">View more blogs<Icon name="arrow" /></a></p>
    </div>
  );
}
