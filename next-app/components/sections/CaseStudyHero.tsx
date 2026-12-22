import { BookDemoLink } from '../ds/BookDemo';

type Props = { breadcrumb: string; title: string; subtitle: string; date?: string };

/** Breadcrumb, title and demo link at the top of every case study. */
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
        <div className="cs-hero-head">
          <h1 className="cs-title">{title}</h1>
          <p className="cs-subtitle">{subtitle}</p>
          {date && <><span className="case-study-published-date">{date}</span>{' '}</>}
          <BookDemoLink className="cs-tour-btn" title="Schedule a Demo"> Take a Product Tour </BookDemoLink>
        </div>
      </div>
    </section>
  );
}
