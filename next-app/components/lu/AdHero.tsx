import type { CSSProperties, ReactNode } from 'react';
import { BookDemoButton } from '../ds/BookDemo';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';

type Props = {
  badge?: string;
  title: string;
  /** Second part of the title, in the accent colour on its own line. */
  accent: string;
  intro: string;
  points: string[];
  trial?: string;
  demo?: string;
  note?: string;
  /** Review badges and ratings. */
  trust: ReactNode;
  /** The picture. */
  children: ReactNode;
};

/** One rating: its stars, filled to the score, above the score and the site it comes from. */
export const Rating = ({ name, score }: { name: string; score: string }) => (
  <div>
    <span className="adp-stars" style={{ '--score': score } as CSSProperties} aria-hidden="true">★★★★★</span>
    <span><b>{score}</b> {name}</span>
  </div>
);

/** First section of the monitoring advert pages, in the Agent Studio hero's design (needs /site/css/agentstudio.css). */
export default function AdHero({ badge, title, accent, intro, points, trial = '30-Days Free Trial', demo = 'Book Scout Demo', note, trust, children }: Props) {
  return (
    <section className="ags-hero">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 col-12 ags-hero-copy">
            {badge && (
              <div className="ags-hero-badge">
                <span className="ags-badge-dot" aria-hidden="true" />
                <p className="ags-badge-text">{badge}</p>
              </div>
            )}
            <h1 className="ags-hero-headline">{title} <span className="ags-hero-accent">{accent}</span></h1>
            <p className="ags-hero-description">{intro}</p>
            <ul className="ags-hero-points">
              {points.map((point) => (
                <li key={point} className="ags-hero-point"><span className="ags-point-icon" aria-hidden="true"><Icon name="check" /></span><span>{point}</span></li>
              ))}
            </ul>
            <div className="ags-hero-buttons">
              <BookDemoButton type="button" className="btn ags-btn-primary" title="Schedule a Demo">{demo}<Icon name="arrow" /></BookDemoButton>
              <button type="button" className="btn ags-btn-secondary" title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">{trial}</button>
            </div>
            {note && <p className="adp-note">{note}</p>}
            <div className="adp-trust">{trust}</div>
          </div>
          <div className="col-lg-6 col-12"><PlayInView className="adp-art">{children}</PlayInView></div>
        </div>
      </div>
    </section>
  );
}
