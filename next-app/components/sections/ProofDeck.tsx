'use client';

import './live-proof.css';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import type { CaseStory } from '../../data/proof-stories';
import Icon from '../ds/Icon';
import type { LiveProofProps } from './LiveProof';

const v = (vars: Record<string, number | string>) => vars as CSSProperties;
const two = (n: number) => String(n).padStart(2, '0');

/** The result: a figure that counts up, a written figure, or a tick. Screen readers get the finished result. */
function Result({ story: { ring, result, label } }: { story: CaseStory }) {
  const share = 'unit' in ring ? ring : undefined;
  return (
    <p className="hcp-result">
      {'check' in ring && <strong><Icon name="check" />{result}</strong>}
      {'text' in ring && <b>{ring.text}</b>}
      {'from' in ring && (
        <>
          <b aria-hidden="true">{share?.about && '~'}<i style={v({ '--to': ring.from })} />{share?.to && <>–<i style={v({ '--to': share.to })} /></>}{share?.unit}</b>
          <span className="hcp-read">{result} </span>
        </>
      )}
      <span aria-hidden={'noun' in ring || undefined}>{'noun' in ring ? `${ring.noun} ` : ''}{label}</span>
      {'noun' in ring && <span className="hcp-read">{label}</span>}
    </p>
  );
}

type Props = LiveProofProps & { size?: 'mid' | 'long' };

/** The working part of LiveProof. Pages use LiveProof, which sets the size of the heading. */
export default function ProofDeck({ title, size, lead, stories, more = true, id }: Props) {
  const count = stories.length;
  const deck = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const [dir, setDir] = useState<'next' | 'back'>('next');
  const [all, setAll] = useState(false);
  const [picked, setPicked] = useState(false); // a visitor who used a control stays in charge
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false); // someone is pointing at a story or tabbing through it
  const from = useRef<number | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    if (picked || !deck.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.3 });
    watch.observe(deck.current);
    return () => watch.disconnect();
  }, [picked]);
  useEffect(() => {
    if (picked || !seen || held) return;
    const next = setTimeout(() => setOn((on + 1) % count), 6000);
    return () => clearTimeout(next);
  }, [picked, seen, held, on, count]);

  const go = (step: 1 | -1) => { setPicked(true); setDir(step === 1 ? 'next' : 'back'); setOn((on + step + count) % count); };
  const down = (e: PointerEvent) => { from.current = e.clientX; dragged.current = false; };
  const up = (e: PointerEvent) => {
    const start = from.current;
    from.current = null;
    if (all || start === null || Math.abs(e.clientX - start) < 45) return;
    dragged.current = true;
    go(e.clientX < start ? 1 : -1);
  };
  // a drag that ends on a link must not open it
  const click = (e: MouseEvent) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; } };

  return (
    <section className="hcp" id={id} aria-labelledby="hcp-title" data-all={all || undefined}>
      <div className="hcp-wrap">
        <div className="hcp-intro">
          {stories[0].href && <p className="hcp-kicker"><span>Case studies</span></p>}
          <h2 id="hcp-title" data-size={size}>{title}</h2>
          <p className="hcp-lead">{lead}</p>
          {more && <a className="hcp-library" href="/Case-Studies.html">Read more case studies<Icon name="arrow" /></a>}
        </div>
        <div className="hcp-side">
          <div
            className="hcp-deck" ref={deck} data-dir={dir}
            onPointerDown={down} onPointerUp={up} onPointerCancel={() => { from.current = null; }} onClickCapture={click} onDragStart={(e) => e.preventDefault()}
            onPointerEnter={(e) => setHeld(e.pointerType === 'mouse')} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
          >
            {stories.map((s, i) => {
              const open = all || i === on;
              const number = <span className="hcp-count"><b>{two(i + 1)}</b> / {two(count)}</span>;
              const place = i === on ? 'front' : i === (on + 1) % count ? 'next' : 'out';
              return (
                <article key={s.title} data-place={place} data-on={open || undefined}>
                  <div className={s.image ? 'hcp-body' : 'hcp-body hcp-quote'} inert={!open}>
                    {s.image && <img src={s.image} alt="" loading="lazy" style={{ aspectRatio: s.ratio ?? '3 / 2' }} />}
                    <div className="hcp-words">
                      {!s.href && <div className="hcp-row"><Result story={s} />{number}</div>}
                      {s.tag && <span className="hcp-tag">{s.tag}</span>}
                      <h3>{s.title}</h3>
                      {(s.text ?? s.by) && <p>{s.text ?? s.by}</p>}
                      {s.facts && <dl className="hcp-facts">{s.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>)}</dl>}
                      {s.numbers && <ul className="hcp-numbers">{s.numbers.map((n) => <li key={n.label}><b>{n.value}</b><span>{n.label}</span></li>)}</ul>}
                      {s.href && <div className="hcp-foot"><a className="hcp-more" href={s.href} aria-label={`Read the full story: ${s.title}`}>Read the full story<span><Icon name="arrow" /></span></a>{number}</div>}
                    </div>
                  </div>
                  {!all && place === 'next' && <button type="button" className="hcp-show" onClick={() => go(1)} aria-label={`Show: ${s.title}`} />}
                </article>
              );
            })}
          </div>
          <div className="hcp-tools">
            {!all && (
              <>
                <button type="button" className="hcp-turn hcp-back" onClick={() => go(-1)} aria-label="Previous story"><Icon name="arrow" /></button>
                <button type="button" className="hcp-turn" onClick={() => go(1)} aria-label="Next story"><Icon name="arrow" /></button>
              </>
            )}
            <button type="button" className="hcp-every" onClick={() => { setPicked(true); setAll(!all); }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><rect x="3.500" y="8" width="13" height="11.500" rx="2" /><path d="M7.500 4.500h11a2 2 0 0 1 2 2v9" strokeLinecap="round" /></svg>
              {all ? 'One at a time' : 'View all'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
