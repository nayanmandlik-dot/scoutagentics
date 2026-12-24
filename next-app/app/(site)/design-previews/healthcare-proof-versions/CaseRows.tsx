import './case-rows.css';
import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import { STORIES } from './stories';

/** The ring beside each case study, in the order of STORIES: `from` is the solid arc, `to` (a range) the soft one after it. */
const RINGS = [{ from: 41, unit: '%' }, { from: 40, to: 60, unit: '%' }, { from: 1, unit: '', full: true }];
const v = (vars: Record<string, number>) => vars as CSSProperties;

function Ring({ i }: { i: number }) {
  const { from, to, unit, full } = RINGS[i];
  const { result, label } = STORIES[i];
  return (
    <div className="cr-ring">
      <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="92" className="cr-track" />
        {to && <circle cx="100" cy="100" r="92" pathLength={100} className="cr-arc cr-soft" style={v({ '--len': to })} />}
        <circle cx="100" cy="100" r="92" pathLength={100} className="cr-arc" style={v({ '--len': full ? 100 : from })} />
      </svg>
      <p>
        <b aria-hidden="true" className={to ? 'cr-range' : undefined}><i style={v({ '--to': from })} />{to && <>–<i style={v({ '--to': to })} /></>}{unit}</b>
        <span className="cr-read">{result} </span><span>{full ? 'score ' : ''}{label}</span>
      </p>
    </div>
  );
}

/** 5. Case Study 1, 2 and 3: three rows with the same layout, joined by a numbered line. */
export default function CaseRows() {
  return (
    <section className="cr" aria-labelledby="cr-title">
      <div className="sc-wrap">
        <div className="cr-head" data-reveal="">
          <h2 id="cr-title">Proof that <span>Scout</span> delivers</h2>
          <p>See how teams get complete visibility and control over their AI workforce and IT operations using Scout.</p>
        </div>
        <ol className="cr-list">
          {STORIES.map((s, i) => (
            <li key={s.href}>
              <PlayInView className="cr-row">
                <span className="cr-node" aria-hidden="true">{i + 1}</span>
                <div className="cr-pic"><img src={s.image} alt="" width={1200} height={800} loading="lazy" /></div>
                <div className="cr-words">
                  <p className="cr-label">Case Study {i + 1}</p>
                  <h3><a href={s.href}>{s.title}</a></h3>
                  <p>{s.text}</p>
                  <span className="cr-more" aria-hidden="true">Read the full story<Icon name="arrow" /></span>
                </div>
                <Ring i={i} />
              </PlayInView>
            </li>
          ))}
        </ol>
        <p className="cr-all"><a className="sc-btn sc-btn-quiet" href="/Case-Studies.html">Read more case studies<Icon name="arrow" /></a></p>
      </div>
    </section>
  );
}
