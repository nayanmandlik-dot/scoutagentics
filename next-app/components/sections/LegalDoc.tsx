import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../ds/scout.css';
import './legal-doc.css';
import { BookDemoButton } from '../ds/BookDemo';
import { RevealOnScroll } from '../ds/Motion';
import SiteHeader from '../ds/SiteHeader';
import BackToTop from '../interactive/BackToTop';
import ContactModal from '../modals/ContactModal';
import GtmNoScript from '../runtime/GtmNoScript';
import SiteScripts from '../runtime/SiteScripts';
import SiteFooter from '../site/SiteFooter';
import { columns } from '../site/footer-data';
import { SCRIPTS } from '../../lib/site-scripts';
import LegalToc, { type TocItem } from './LegalToc';

/*
 * Everything the five legal pages share (Privacy Policy, Terms of Service, Sitemap, Legal Notice, Subprocessors):
 * the page frame, a title band, links between the five pages, a contents list and one reading panel.
 */

/** The footer's Legal links, so the footer and these pages always list the same five. */
export const LEGAL_LINKS = columns.find((c) => c.title === 'Legal')!.links;

export function legalMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `https://www.scoutagentics.com${path}`;
  return {
    title,
    description,
    robots: 'index, follow',
    authors: { name: 'Scout' },
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
    twitter: { title, description },
    other: { title },
  };
}

type LegalPageProps = {
  id: string;
  /** This page's address, to mark it in the links between the legal pages. */
  path: string;
  title: string;
  lead: ReactNode;
  /** Short facts under the introduction, such as the date of the last change. */
  meta?: ReactNode;
  /** A button under the introduction. */
  action?: ReactNode;
  toc: TocItem[];
  children: ReactNode;
};

export function LegalPage({ id, path, title, lead, meta, action, toc, children }: LegalPageProps) {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-article" id={id}>
        <div className="policy-bg-wrap ldoc">
          <header className="ldoc-hero">
            <h1>{title}</h1>
            <p className="ldoc-lead">{lead}</p>
            {meta && <p className="ldoc-meta">{meta}</p>}
            {action}
          </header>
          <nav className="ldoc-pages" aria-label="Legal pages">
            <ul>
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}><a href={l.href} aria-current={l.href === path ? 'page' : undefined}>{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="ldoc-layout">
            <LegalToc items={toc} />
            <div className="ldoc-panel">{children}</div>
          </div>
        </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">Book a Demo</BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}

/** One section of the document, with an optional number. */
export function LegalSection({ id, num, title, children }: { id: string; num?: number; title: ReactNode; children: ReactNode }) {
  return (
    <section className="ldoc-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{num !== undefined && <span className="ldoc-num">{num}. </span>}{title}</h2>
      {children}
    </section>
  );
}

/**
 * Something the project does not say, for the company to supply. Shown on the page so it cannot be missed:
 * search for "<Review" to find them all, and replace each one before publishing.
 */
export function Review({ inline = false, children }: { inline?: boolean; children: ReactNode }) {
  if (inline) return <span className="ldoc-review-inline">[{children}]</span>;
  return <div className="ldoc-review" role="note"><strong>For review: </strong>{children}</div>;
}

/** A list whose letters belong to the wording, because other clauses refer to them: ["(a)", "text"]. */
export function Clauses({ items }: { items: [string, ReactNode][] }) {
  return (
    <ul className="ldoc-clauses">
      {items.map(([mark, text]) => <li key={mark}><span>{mark} </span><span>{text}</span></li>)}
    </ul>
  );
}

/** Name and value pairs, such as company or contact details. */
export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="ldoc-facts">
      {rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
    </dl>
  );
}

export const PRIVACY_EMAIL = 'privacy@anisolutions.com';
export const Mail = ({ to = PRIVACY_EMAIL }: { to?: string }) => <a href={`mailto:${to}`}>{to}</a>;
export const Phone = () => <a href="tel:+17706148246">+1-770-614-8246</a>;

/** The address on the contact page. The landing pages' footer gives Suite 104 instead. */
export const CompanyAddress = () => (
  <>2182 Sandy Dr, Suite 203, State College, PA 16803 <Review inline>Suite number to be confirmed: 203 or 104</Review></>
);
