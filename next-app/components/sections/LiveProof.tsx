'use client';

import './live-proof.css';
import { useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import type { CaseStory } from '../../data/case-stories';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';

const v = (vars: Record<string, number | string>) => vars as CSSProperties;

/** The result: a ring that fills to the figure, or a closed ring around a count, a written figure or a tick. */
function ResultRing({ story: { ring, result, label } }: { story: CaseStory }) {
  const share = 'unit' in ring ? ring : undefined;
  const arc = share ? share.from : 'arc' in ring && ring.arc ? ring.arc : 100;
  return (
    <>
      <svg viewBox="0 0 240 240" fill="none" aria-hidden="true">
        <circle cx="120" cy="120" r="108" className="hcp-ticks" pathLength={120} />
        <circle cx="120" cy="120" r="94" className="hcp-track" />
        {share?.to && <circle cx="120" cy="120" r="94" pathLength={100} className="hcp-arc hcp-soft" style={v({ '--len': share.to })} />}
        <circle cx="120" cy="120" r="94" pathLength={100} className="hcp-arc" style={v({ '--len': arc })} />
      </svg>
      <p>
        {'check' in ring && <><svg className="hcp-tick" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M11 25.500l9 9L37.500 15" pathLength={100} /></svg><strong>{result}</strong></>}
        {'text' in ring && <b className="hcp-range">{ring.text}</b>}
        {'from' in ring && (
          <>
            <b aria-hidden="true" className={share?.to ? 'hcp-range' : undefined}>{share?.about && '~'}<i style={v({ '--to': ring.from })} />{share?.to && <>–<i style={v({ '--to': share.to })} /></>}{share?.unit}</b>
            <span className="hcp-read">{result} </span>
          </>
        )}
        <span>{'noun' in ring ? `${ring.noun} ` : ''}{label}</span>
      </p>
    </>
  );
}

const Facts = ({ story: { facts, numbers } }: { story: CaseStory }) => (
  <>
    {facts && <dl className="hcp-facts">{facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>)}</dl>}
    {numbers && <ul className="hcp-numbers">{numbers.map((n) => <li key={n.label}><b>{n.value}</b><span>{n.label}</span></li>)}</ul>}
  </>
);

type Props = {
  /** Put the coloured part in a <span>. */
  title: ReactNode;
  lead: string;
  /** Three case studies from data/case-stories.ts, first one shown first. */
  stories: CaseStory[];
  /** Shape of the picture. "16 / 9" suits a mix of wide and tall pictures. */
  ratio?: string;
  /** Show the "Read more case studies" button. */
  more?: boolean;
  id?: string;
};

/**
 * "Proof that … works", used on every page with a case study section: a large picture with its result in a ring.
 * Stories play one after another until the visitor picks one or pauses. Stories without a picture show their facts on a panel instead.
 */
export default function LiveProof({ title, lead, stories, ratio = '3 / 2', more = true, id }: Props) {
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);
  const pick = (i: number) => { setOn(i); setAuto(false); };
  // the picture and the ring lean a little towards the pointer
  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--y', ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
  };
  const rest = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty('--x', '0'); e.currentTarget.style.setProperty('--y', '0'); };
  const pictures = stories.every((s) => s.image);

  return (
    <section className="hcp" id={id} aria-labelledby="hcp-title" style={v({ '--ratio': ratio })}>
      <PlayInView className="hcp-play">
        {pictures && <div className="hcp-light" aria-hidden="true">{stories.map((s, i) => <img key={s.title} src={s.image} alt="" loading="lazy" data-on={i === on || undefined} />)}</div>}
        <div className="hcp-wrap">
          <div className="hcp-top">
            <div><h2 id="hcp-title">{title}</h2><p>{lead}</p></div>
            {more && <a className="hcp-all" href="/Case-Studies.html">Read more case studies<Icon name="arrow" /></a>}
          </div>

          <div className="hcp-stage" data-auto={auto || undefined}>
            <div className={stories.some((s) => s.facts) ? 'hcp-words hcp-long' : 'hcp-words'}>
              {stories.map((s, i) => (
                <div key={s.title} data-on={i === on || undefined}>
                  {s.tag && <span className="hcp-tag">{s.tag}</span>}
                  <h3>{s.title}</h3>
                  {(s.text ?? s.by) && <p>{s.text ?? s.by}</p>}
                  {pictures && <Facts story={s} />}
                  {s.href && <a href={s.href}>Read the full story<span><Icon name="arrow" /></span></a>}
                </div>
              ))}
            </div>
            <div className="hcp-view" onPointerMove={lean} onPointerLeave={rest}>
              <div className={pictures ? 'hcp-pics' : 'hcp-pics hcp-panels'}>
                {stories.map((s, i) => <div key={s.title} data-on={i === on || undefined}>{pictures ? <img src={s.image} alt="" width={1200} height={800} loading="lazy" style={{ objectPosition: s.focus }} /> : <Facts story={s} />}</div>)}
              </div>
              <div className="hcp-rings">{stories.map((s, i) => <div key={s.title} data-on={i === on || undefined}><ResultRing story={s} /></div>)}</div>
            </div>
          </div>

          <div className="hcp-rail" data-auto={auto || undefined}>
            <div role="group" aria-label="Choose a case study">
              {stories.map((s, i) => (
                <button key={s.title} type="button" aria-pressed={i === on} onClick={() => pick(i)}>
                  <span className="hcp-time" onAnimationEnd={() => setOn((i + 1) % stories.length)} />
                  <b>{s.result}</b><span>{s.short ?? s.title}</span>
                </button>
              ))}
            </div>
            <button type="button" className="hcp-pause" onClick={() => setAuto(!auto)} aria-label={auto ? 'Pause the stories' : 'Play the stories'}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{auto ? <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" /> : <path d="M8 5v14l11-7z" />}</svg>
            </button>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
