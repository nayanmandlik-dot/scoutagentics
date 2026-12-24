import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';
import { CASES, type CaseStory } from '../../../../data/proof-stories';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The homepage's own three case studies, words and pictures unchanged. */
export const STORIES: CaseStory[] = [CASES.fortune200, CASES.downtime, CASES.ecommerce];

export const Heading = () => (
  <div className="cv-top">
    <div><h2>Proof that <span>governed AI</span> works</h2><p className="sc-lead">See how teams run AI agents with confidence, clarity, and control using Scout.</p></div>
    <a className="sc-btn sc-btn-quiet" href="/Case-Studies.html">Read more case studies<Icon name="arrow" /></a>
  </div>
);

/** A result such as 41%: counts up when its box gets data-on. The written result is what screen readers get. */
export function Result({ story: { ring, result, label } }: { story: CaseStory }) {
  const share = 'unit' in ring && !ring.to ? ring : undefined;
  return (
    <p className="cv-result">
      {share ? <><b aria-hidden="true">{share.about && '~'}<i style={vars({ '--to': share.from })} />{share.unit}</b><span className="cv-read">{result} </span></> : <b>{result}</b>}
      <span>{label}</span>
    </p>
  );
}

export const More = ({ story, tab }: { story: CaseStory; tab?: number }) => <a className="cv-more" href={story.href} tabIndex={tab} aria-label={`Read the full story: ${story.title}`}>Read the full story<span><Icon name="arrow" /></span></a>;
