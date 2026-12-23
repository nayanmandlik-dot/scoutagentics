import type { ReactNode } from 'react';
import './legal-doc.css';

/*
 * Layout shared by the legal pages (Privacy Policy, Terms of Service, Legal Notice, Subprocessors, Sitemap):
 * a centred title band, then one column of section cards, each with a dotted, optionally numbered heading
 * and a ruled body. Wrap the page content in <div className="policy-bg-wrap ldoc"> inside main.pg.pg-article.
 */

export function LegalHero({ title, titleId, lead, meta, children }: { title: ReactNode; titleId?: string; lead?: ReactNode; meta?: ReactNode; children?: ReactNode }) {
  return (
    <header className="ldoc-hero">
      <div className="container">
        <div className="ldoc-hero-inner">
          <h1 className="ldoc-title" id={titleId}>{title}</h1>
          {lead && <p className="ldoc-lead">{lead}</p>}
          {meta && <p className="ldoc-meta">{meta}</p>}
          {children}
        </div>
      </div>
    </header>
  );
}

export function LegalStack({ children }: { children: ReactNode }) {
  return (
    <div className="container">
      <div className="ldoc-stack">{children}</div>
    </div>
  );
}

/** A section card. Without a title it is the opening card: no heading, teal rule. */
export function LegalCard({ id, num, title, label, children }: { id?: string; num?: number | string; title?: ReactNode; label?: string; children?: ReactNode }) {
  if (!title) {
    return (
      <section className="ldoc-card ldoc-intro" aria-label={label ?? 'Introduction'}>
        <div className="ldoc-body">{children}</div>
      </section>
    );
  }
  const titleId = id ? `${id}-title` : undefined;
  return (
    <section className="ldoc-card" id={id} aria-labelledby={titleId} data-reveal="">
      <h2 className="ldoc-card-title" id={titleId}>
        <span className="ldoc-dot" aria-hidden="true" />
        <span>
          {num !== undefined && <span className="ldoc-num">{num}. </span>}
          {title}
        </span>
      </h2>
      {children && <div className="ldoc-body">{children}</div>}
    </section>
  );
}
