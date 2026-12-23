'use client';

import './live-proof.css';
import { useState, type CSSProperties, type PointerEvent } from 'react';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import { STORIES } from './stories';

/** The numbers inside each ring, in the order of STORIES: `from` is the solid arc, `to` (a range) the soft one after it. */
const RINGS = [{ from: 41, unit: '%' }, { from: 40, to: 60, unit: '%' }, { from: 1, unit: '', full: true }];
const v = (vars: Record<string, number | string>) => vars as CSSProperties;

/** 4. Live proof: a large picture with its result in a ring. Stories play one after another until the visitor picks one or pauses. */
export default function LiveProof() {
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

  return (
    <section className="lp" aria-labelledby="lp-title">
      <PlayInView className="lp-play">
        <div className="lp-light" aria-hidden="true">{STORIES.map((s, i) => <img key={s.href} src={s.image} alt="" loading="lazy" data-on={i === on || undefined} />)}</div>
        <div className="sc-wrap">
          <div className="lp-top">
            <div><h2 id="lp-title">Proof that <span>Scout</span> delivers</h2><p>See how teams get complete visibility and control over their AI workforce and IT operations using Scout.</p></div>
            <a className="sc-btn sc-btn-quiet" href="/Case-Studies.html">Read more case studies<Icon name="arrow" /></a>
          </div>

          <div className="lp-stage" data-auto={auto || undefined}>
            <div className="lp-words">
              {STORIES.map((s, i) => (
                <div key={s.href} data-on={i === on || undefined}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href={s.href}>Read the full story<span><Icon name="arrow" /></span></a>
                </div>
              ))}
            </div>
            <div className="lp-view" onPointerMove={lean} onPointerLeave={rest}>
              <div className="lp-pics">{STORIES.map((s, i) => <div key={s.href} data-on={i === on || undefined}><img src={s.image} alt="" width={1200} height={800} loading="lazy" /></div>)}</div>
              <div className="lp-rings">
                {STORIES.map((s, i) => {
                  const { from, to, unit, full } = RINGS[i];
                  return (
                    <div key={s.href} data-on={i === on || undefined}>
                      <svg viewBox="0 0 240 240" fill="none" aria-hidden="true">
                        <circle cx="120" cy="120" r="108" className="lp-ticks" pathLength={120} />
                        <circle cx="120" cy="120" r="94" className="lp-track" />
                        {to && <circle cx="120" cy="120" r="94" pathLength={100} className="lp-arc lp-soft" style={v({ '--len': to })} />}
                        <circle cx="120" cy="120" r="94" pathLength={100} className="lp-arc" style={v({ '--len': full ? 100 : from })} />
                      </svg>
                      <p>
                        <b aria-hidden="true" className={to ? 'lp-range' : undefined}><i style={v({ '--to': from })} />{to && <>–<i style={v({ '--to': to })} /></>}{unit}</b>
                        <span className="lp-read">{s.result} </span><span>{full ? 'score ' : ''}{s.label}</span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lp-rail" data-auto={auto || undefined}>
            <div role="group" aria-label="Choose a case study">
              {STORIES.map((s, i) => (
                <button key={s.href} type="button" aria-pressed={i === on} onClick={() => pick(i)}>
                  <span className="lp-time" onAnimationEnd={() => setOn((i + 1) % STORIES.length)} />
                  <b>{s.result}</b><span>{s.title}</span>
                </button>
              ))}
            </div>
            <button type="button" className="lp-pause" onClick={() => setAuto(!auto)} aria-label={auto ? 'Pause the stories' : 'Play the stories'}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{auto ? <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" /> : <path d="M8 5v14l11-7z" />}</svg>
            </button>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
