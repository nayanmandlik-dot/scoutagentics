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
  title: 'Help Guides for Monitoring & AI Features | Scout',
  description: 'Access Scout support guides, tutorials, and troubleshooting tips for monitoring, alerts, and AI-powered observability features across your IT stack.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Help-guide.html' },
  other: { title: 'Help Guides for Monitoring & AI Features | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/help-guides.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/banner.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-Help-guide">
      <div className="hg-page-bg">
        <section className="helpguide-hero-section">
          <div className="container-fluid px-0">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-lg-9 col-md-10 text-center hero-content">
                  <h1 className="helpguide-hero-title">
                    Help Guides
                  </h1>
                  <p className="helpguide-hero-subtitle">
                    Learn how to use and customize your Scout account
                  </p>
                  <BookDemoButton type="button" className="hero-tour-btn" title="Schedule a Demo">
                    Take a Product Tour
                  </BookDemoButton>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="helpguides-section">
          <div className="container">
            <div className="row gy-4">
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12 mb-3 ">
                <div className="help-guide-card  position-relative box-card">
                  <a href="/dashboard-overview.html">
                    <div className="icon  help-guide-img">
                      <img src="/Images/Usecases-feature/feature/dashboard/Core%20Dashboard.png" className="img-fluid" alt="Stats summary" />
                    </div>
                  </a>
                  <div className="card-body">
                    <a href="/dashboard-overview.html">
                      <div className="help-guide-title">
                        <p>
                        Dashboard Overview
                        </p>
                      </div>
                    </a>
                    <div className="help-guide-p">
                      <a href="/dashboard-overview.html">
                        {" "}
                      </a>
                      <a href="/dashboard-overview.html">
                        {"Read More "}
                        <img src="/Images/Usecases-feature/learn-more-arrow.svg" alt="Go To Scout Dashboard-Overview Page" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12 mb-3">
                <div className="help-guide-card  position-relative box-card">
                  <a href="/app-overview.html">
                    <div className="icon  help-guide-img">
                      <img src="/Images/Usecases-feature/feature/App/Centralized%20Control.png" className="img-fluid" alt="App oversight" />
                    </div>
                  </a>
                  <div className="card-body">
                    <a href="/app-overview.html">
                      <div className="help-guide-title">
                        <p>
                        App Overview
                        </p>
                      </div>
                    </a>
                    <div className="help-guide-p">
                      <a href="/app-overview.html">
                        {" "}
                      </a>
                      <a href="/app-overview.html">
                        {"Read More "}
                        <img src="/Images/Usecases-feature/learn-more-arrow.svg" alt="Go To Scout App Overview Page" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12 mb-3">
                <div className="help-guide-card  position-relative box-card">
                  <a href="/alert-policy.html">
                    <div className="icon  help-guide-img">
                      <img src="/Images/Usecases-feature/usecases/monitoring/Alerts%20and%20Management.png" className="img-fluid" alt="Alert notification policy" />
                    </div>
                  </a>
                  <div className="card-body">
                    <a href="/alert-policy.html">
                      <div className="help-guide-title">
                        <p>
                        Alert Policy Overview
                        </p>
                      </div>
                    </a>
                    <div className="help-guide-p">
                      <a href="/alert-policy.html">
                        {" "}
                      </a>
                      <a href="/alert-policy.html">
                        {"Read More "}
                        <img src="/Images/Usecases-feature/learn-more-arrow.svg" alt="Go To Scout Alert Policy Overview Page" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12 mb-3">
                <div className="help-guide-card  position-relative box-card">
                  <a href="/monitoring-points.html">
                    <div className="icon   help-guide-img">
                      <img src="/Images/Usecases-feature/feature/dashboard/Monitoring%20Stats.png" className="img-fluid" alt="Monitoring points" />
                    </div>
                  </a>
                  <div className="card-body">
                    <a href="/monitoring-points.html">
                      <div className="help-guide-title">
                        <p>
                        Monitoring Points
                        </p>
                      </div>
                    </a>
                    <div className="help-guide-p">
                      <a href="/monitoring-points.html">
                        {" "}
                      </a>
                      <a href="/monitoring-points.html">
                        {"Read More "}
                        <img src="/Images/Usecases-feature/learn-more-arrow.svg" alt="Go To Scout Alert Policy Overview Page" />
                      </a>
                    </div>
                  </div>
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
      <BackToTop alwaysVisible />
      <GtmNoScript />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
