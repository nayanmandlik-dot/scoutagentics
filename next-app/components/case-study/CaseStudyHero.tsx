import { BookDemoLink } from '@/components/ds/BookDemo';
import CaseStudyActions from './CaseStudyActions';
import './case-study.css';

type Props = { breadcrumb: string; title: string; subtitle: string; date?: string };

/** Breadcrumb, then a card with the title, summary line, date and actions, at the top of every case study. */
export default function CaseStudyHero({ breadcrumb, title, subtitle, date }: Props) {
  return (
    <section className="cs-hero-zone">
      <div className="container">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/"><i className="fa-solid fa-house"></i> Home</a></li>
            <li className="breadcrumb-item active" aria-current="page">{breadcrumb}</li>
          </ol>
        </nav>
        <div className="cs-hero-head cs-hero-card">
          <h1 className="cs-title">{title}</h1>
          <p className="cs-subtitle">{subtitle}</p>
          {date && (
            <p className="case-study-published-date">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.500" width="16" height="14.500" rx="3" /><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4" /></svg>
              {date}
            </p>
          )}
          <CaseStudyActions title={title}>
            <BookDemoLink className="cs-tour-btn" title="Schedule a Demo">Take a Product Tour</BookDemoLink>
          </CaseStudyActions>
        </div>
      </div>
    </section>
  );
}
