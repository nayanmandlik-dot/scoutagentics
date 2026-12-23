'use client';

import './open-story.css';
import { Heading, More, Result, STORIES } from './parts';
import { useSteps } from './useSteps';

/** 1. Three tall pictures side by side. One opens wide and tells its story; the other two wait as slim strips with their result. */
export default function OpenStory() {
  const { box, on, auto, pick } = useSteps(STORIES.length, 6);
  return (
    <section className="cv c1" aria-label="Version 1: Open a story">
      <div className="sc-wrap">
        <Heading />
        <div className="c1-row" ref={box} data-auto={auto || undefined}>
          {STORIES.map((s, i) => (
            <article key={s.title} data-on={i === on || undefined}>
              <img src={s.image} alt="" width={1200} height={800} loading="lazy" style={{ objectPosition: s.focus }} />
              <div className="c1-story" inert={i !== on}>
                <Result story={s} />
                <div><h3>{s.title}</h3><p>{s.text}</p><More story={s} /></div>
              </div>
              <button type="button" aria-expanded={i === on} onClick={() => pick(i)}><b>{s.result}</b><span>{s.title}</span><i aria-hidden="true" /></button>
              <span className="c1-time" key={String(i === on)} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
