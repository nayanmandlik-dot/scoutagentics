import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/components/ds/scout.css';
import { RevealOnScroll } from '@/components/ds/Motion';
import SiteHeader from '@/components/ds/SiteHeader';
import { BookDemoButton } from '@/components/ds/BookDemo';
import BackToTop from '@/components/interactive/BackToTop';
import TrialModal from '@/components/modals/TrialModal';
import GtmNoScript from '@/components/runtime/GtmNoScript';
import SiteScripts from '@/components/runtime/SiteScripts';
import SiteFooter from '@/components/site/SiteFooter';
import { caseStudy } from '@/data/case-studies';
import { SCRIPTS } from '@/lib/site-scripts';
import CaseStudyHero from './CaseStudyHero';
import CaseStudyMore from './CaseStudyMore';

const SITE = 'https://www.scoutagentics.com';
const ORGANIZATION = { '@id': `${SITE}/#organization`, '@type': 'Organization', name: 'Scout' };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Aug 12, 2024" as 2024-08-12. */
function isoDate(shown: string) {
  const [, month, day, year] = shown.match(/^(\w{3}) (\d{1,2}), (\d{4})$/) ?? [];
  const m = MONTHS.indexOf(month);
  if (m < 0) throw new Error(`Case study date "${shown}" is not like "Aug 12, 2024"`);
  return `${year}-${String(m + 1).padStart(2, '0')}-${day.padStart(2, '0')}`;
}

type Picture = { url: string; width?: number; height?: number };

/** The breadcrumb and Article data search engines read, from the page's facts and its metadata. */
function jsonLd(href: string, breadcrumb: string, metadata: Metadata) {
  const study = caseStudy(href);
  if (!study.updated || !study.date) return null;
  const ld = study.differs?.ld ?? {};
  const picture = [metadata.openGraph?.images].flat()[0] as Picture | undefined;
  const canonical = metadata.alternates?.canonical;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: ld.breadcrumb ?? breadcrumb },
        ],
      },
      {
        '@type': 'Article',
        mainEntityOfPage: { '@type': 'WebPage', '@id': typeof canonical === 'string' ? canonical : `${SITE}${href}` },
        headline: ld.headline ?? String(metadata.title),
        description: ld.description ?? metadata.description,
        image: { '@type': 'ImageObject', url: ld.image ?? picture?.url, width: picture?.width, height: picture?.height },
        author: { ...ORGANIZATION, url: `${SITE}/` },
        publisher: { ...ORGANIZATION, logo: { '@type': 'ImageObject', url: `${SITE}/Images/Scout.webp` } },
        datePublished: ld.published ?? isoDate(study.date),
        dateModified: study.updated,
      },
    ],
  };
}

/** "/Network%20Reliability-Case-study.html" as "pg-Network-Reliability-Case-study". */
const pageId = (href: string) => `pg-${decodeURIComponent(href).replace(/^\//, '').replace(/\.html$/, '').replace(/ /g, '-')}`;

type Props = {
  /** This page's address as data/case-studies.ts lists it, e.g. "/eisroicasestudy.html". */
  href: string;
  /** The big title and the line under it. */
  title: string;
  subtitle: string;
  /** The page's `metadata` export: its title, description and picture also go into the JSON-LD. */
  metadata: Metadata;
  /** Words on the sticky demo button. */
  demo?: 'Book a Scout Demo' | 'Book a Demo';
  /** The pop-up form the page's buttons open. */
  modal?: ReactNode;
  /** The article. */
  children: ReactNode;
};

/**
 * Everything a case study page has around its article: stylesheets, JSON-LD, header, title with date and actions,
 * share buttons and related case studies, footer, sticky demo button and site scripts.
 */
export default function CaseStudyPage({ href, title, subtitle, metadata, demo = 'Book a Scout Demo', modal = <TrialModal />, children }: Props) {
  const study = caseStudy(href);
  const breadcrumb = study.differs?.breadcrumb ?? study.title;
  const ld = jsonLd(href, breadcrumb, metadata);
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld, null, 2) }} />}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-article" id={pageId(href)}>
        <div className="cs-page-bg">
          <CaseStudyHero breadcrumb={breadcrumb} title={title} subtitle={subtitle} date={study.date} />
          {children}
          <CaseStudyMore />
        </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">{demo}</BookDemoButton>
      </div>
      <BackToTop alwaysVisible />
      <GtmNoScript />
      {modal}
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
