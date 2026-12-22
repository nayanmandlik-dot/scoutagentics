import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import HubSpotForm from '../../../../components/forms/HubSpotForm';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Meeting Scheduled | Scout Cloud Monitoring',
  description: 'Optimize and secure your network with Scout. Monitor web apps, business apps, and performance to improve uptime and reduce costs.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/meeting-scheduled.html' },
  openGraph: {
    images: { url: 'https://www.scoutagentics.com/Images/Ad-marketing/thumbnail.png' },
  },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/error.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/thankyou.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-meeting-scheduled">
      <div className="ty-page-bg">
        <section id="thankyou-section" className="position-relative overflow-hidden">
          <div className="container">
            <div className="row justify-content-center text-center">
              <div className="col-lg-10">
                <h1 className="thankyou-title">
                  <span>
                    Thank You
                  </span>
                  {" For Connecting With Us."}
                </h1>
                <p className="thankyou-subtitle">
                  One of our consultants will respond to you shortly.
                </p>
                <p className="thankyou-desc">
                  In the meantime, feel free to explore our latest insights and updates.
                </p>
                <div className="row justify-content-center mt-5 g-4">
                  <div className="col-md-4 col-sm-6">
                    <a href="/blog/" className="thankyou-card">
                      {" "}
                      <img src="/Images/nav-icons/Blogs.png" alt="Blogs" className="img-fluid" />
                      <p>
                        Blogs
                      </p>
                    </a>
                  </div>
                  <div className="col-md-4 col-sm-6">
                    <a href="/Case-Studies.html" className="thankyou-card">
                      {" "}
                      <img src="/Images/nav-icons/Case%20Studies.png" alt="Case Studies" className="img-fluid" />
                      <p>
                        Case Studies
                      </p>
                    </a>
                  </div>
                </div>
                <div className="mt-5">
                  <p className="thankyou-text">
                    {"We are excited to assist you, whether you're an independent consultant, a growing start-up, a large enterprise, or an IT organization."}
                  </p>
                  <h4 className="thankyou-footer">
                    Have a fantastic day, and we look forward to speaking with you soon!
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <div className="modal fade pt-5" id="scrollableModal" tabIndex={-1} aria-labelledby="scrollableModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content p-4">
            <div className="modal-header">
              <img src="/Images/ScoutITAI-Logo.svg" alt="Logo" className="logo img-fluid" />
              {" "}
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" style={{"marginLeft":"250px"}}></button>
            </div>
            <div className="modal-body">
              <HubSpotForm region="na1" portalId="46858200" formId="cff9fb26-c5e0-4dc7-adb4-5802511c4d53" />
              <div className="trust-form">
                <div className="row text-center pt-2 pb-2 justify-content-center g-4">
                  <div className="col-auto">
                    <img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" alt="Capterra Shortlist 2024 badge" className="img-fluid" />
                  </div>
                  <div className="col-auto">
                    <img src="/Images/Ad-marketing/capterra2.svg" alt="Capterra award badge" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.hotjar} />
    </>
  );
}
