import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import Stage from './Stage';
import { STORIES } from './stories';

const n = (i: number) => ({ '--i': i }) as CSSProperties;
const Head = () => (
  <div className="hp-head">
    <h2>Proof that <span>Scout</span> delivers</h2>
    <p>See how teams get complete visibility and control over their AI workforce and IT operations using Scout.</p>
  </div>
);
const More = () => <a className="sc-btn sc-btn-quiet hp-all" href="/Case-Studies.html">Read more case studies<Icon name="arrow" /></a>;

/** 1. One large picture, one story at a time. */
export const BigPicture = () => (
  <section className="hp hp1"><div className="sc-wrap"><div className="hp-top"><Head /><More /></div><Stage /></div></section>
);

/** 2. Pictures and words change sides, with a line leading from each story to the next. */
const Turn = ({ back }: { back: boolean }) => {
  const d = back ? 'M1000 0v34q0 26-26 26H386q-26 0-26 26v34' : 'M360 0v34q0 26 26 26h588q26 0 26 26v34';
  return <svg className="hp-turn" viewBox="0 0 1360 120" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d={d} className="hp-faint" /><path d={d} pathLength={1} className="hp-go" /></svg>;
};
export const StoryPath = () => (
  <section className="hp hp2">
    <PlayInView className="sc-wrap"><Head />
      {STORIES.map((s, i) => (
        <div key={s.href}>
          {i > 0 && <Turn back={i % 2 === 0} />}
          <article className="hp-step" data-reveal="">
            <div className="hp-pic"><img src={s.image} alt="" width={1200} height={800} loading="lazy" /></div>
            <div><h3><a href={s.href}>{s.title}</a></h3><p>{s.text}</p><span className="sc-link" aria-hidden="true">Read the full story<Icon name="arrow" /></span></div>
          </article>
        </div>
      ))}
      <More /></PlayInView>
  </section>
);

/** 3. The result comes first, in large type; each story is one wide line. */
export const ResultsFirst = () => (
  <section className="hp hp3">
    <div className="sc-wrap"><div className="hp-top"><Head /><More /></div>
      <div className="hp-lines">
        {STORIES.map((s, i) => (
          <article key={s.href} className="hp-line" data-reveal="" style={n(i)}>
            <p className="hp-result"><b>{s.result}</b><span>{s.label}</span></p>
            <div><h3><a href={s.href}>{s.title}</a></h3><p>{s.text}</p><span className="sc-link" aria-hidden="true">Read the full story<Icon name="arrow" /></span></div>
            <div className="hp-pic"><img src={s.image} alt="" width={1200} height={800} loading="lazy" /></div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
