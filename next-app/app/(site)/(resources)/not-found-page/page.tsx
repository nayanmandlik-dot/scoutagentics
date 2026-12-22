import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Page Not Found (404) | Scout AI Monitoring',
  description: "The page you are looking for could not be found. Return to Scout's homepage to explore cloud monitoring, AI observability, and reliability solutions.",
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Error.html' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/error.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <noscript dangerouslySetInnerHTML={{ __html: " <img height=\"1\" width=\"1\" style=\"display:none;\" alt=\"\" src=\"https://px.ads.linkedin.com/collect/?pid=8862948&fmt=gif\" /> " }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-not-found-page">
      <section className="err-hero">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6 err-copy">
              <h1 className="err-title">
                Ooops No Page Found!!
              </h1>
              <a href="/" className="err-btn">
                {"Go To Homepage "}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </div>
            <div className="col-lg-6 text-center">
              <img src="/Images/error-illustrator.webp" alt="404 - page not found" className="img-fluid err-illustration" />
            </div>
          </div>
        </div>
      </section>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.error} />
    </>
  );
}
