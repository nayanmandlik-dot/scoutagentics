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
  title: 'Sitemap – Scout Monitoring Platform Pages',
  description: 'Navigate Scout Monitor’s sitemap to explore cloud monitoring solutions, case studies, and resources for optimized network performance',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/SiteMap.html' },
  other: { title: 'Sitemap – Scout Monitoring Platform Pages' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/css/bootstrap.min.css" integrity="sha384-B0vP5xmATw1+K9KRQjQERJvTumQW0nPEzvF6L/Z6nronJ3oUOFUFpCjEUQouq2+l" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/sitemap.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-SiteMap">
      <div className="sm-page-bg">
        <section className="sitemap-hero-section">
          <div className="container-fluid px-0">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-lg-9 col-md-10 text-center hero-content">
                  <h1 className="sitemap-hero-title">
                    Sitemap
                  </h1>
                  <p className="sitemap-hero-subtitle">
                    Explore everything on Scout — find any page, all in one place.
                  </p>
                  <BookDemoButton type="button" className="hero-tour-btn" title="Schedule a Demo">
                    Take a Product Tour
                  </BookDemoButton>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="commonSection siteMap siteMapUrl pb-0" style={{"marginTop":"0"}}>
          <div className="container">
            <div className="row">
              <div className="col-lg-12 mb-30">
                <div className="sitemap__list-container Home">
                  <a href="/index.html" title="Go to Scout Home Page" className="sitemap__title-link">
                    <h4 className="sitemap__title ">
                      Home
                    </h4>
                  </a>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-4">
                <div className="siteMapUrl__list">
                  <h4 className="Pages-options">
                    Features
                  </h4>
                  <ol className="tree-structure">
                    <li>
                      <span className="num">
                        1
                      </span>
                      <ol>
                        <li>
                        <span className="num">
                        1.1
                        </span>
                        {" "}
                        <a href="/feature/agentstudio.html" title="Go to Agent Studio Page">
                        Agent Studio
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        1.2
                        </span>
                        {" "}
                        <a href="/Solutions/missioncontrol.html" title="Go to Centralized Agent Ops Page">
                        Centralized Agent Ops
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        1.3
                        </span>
                        {" "}
                        <a href="/assessment.html" title={"Go to Agentic Assessment & Discovery Page"}>
                        {"Agentic Assessment & Discovery"}
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        1.4
                        </span>
                        {" "}
                        <a href="/feature/eis.html" title="Go to Enterprise Event Intelligence Page">
                        Enterprise Event Intelligence
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        1.5
                        </span>
                        {" "}
                        <a href="/feature/RPI-index.html" title={"Go to Reliability & Agent Impact Intelligence Page"}>
                        Reliability Intelligence Index (RI²)
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        1.6
                        </span>
                        {" "}
                        <a href="/promise-theory.html" title="Go to Promise Theory Governance Page">
                        Promise Theory Governance
                        </a>
                        </li>
                      </ol>
                    </li>
                  </ol>
                </div>
              </div>
              <div className="col-md-4">
                <div className="siteMapUrl__list">
                  <h4 className="Pages-options">
                    Solutions
                  </h4>
                  <ol className="tree-structure">
                    <li>
                      <span className="num">
                        2
                      </span>
                      <ol>
                        <li>
                        <span className="num">
                        2.1
                        </span>
                        {" "}
                        <a href="/feature/eis.html" title="Go to Total Signal Page – Enterprise Event Intelligence System">
                        Total Signal
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        2.2
                        </span>
                        {" "}
                        <a href="/Solutions/atp.html" title="Go to Agentic Ignition Page – Agentic Transformation Platform">
                        Agentic Ignition
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        2.3
                        </span>
                        {" "}
                        <a href="/feature/agentstudio.html" title="Go to The Forge Page – Agentic Studio Build">
                        The Forge
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        2.4
                        </span>
                        {" "}
                        <a href="/feature/agentstudio.html" title={"Go to Ground Control Page – Agentic Studio Management & Governance"}>
                        Ground Control
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        2.5
                        </span>
                        {" "}
                        <a href="/Solutions/missioncontrol.html" title="Go to Mission Control Page – Agentic Workforce Execution">
                        Mission Control
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        2.6
                        </span>
                        {" "}
                        <a href="/Solutions/recodeIT.html" title="Go to Legacy Liftoff Page – recodeIT">
                        Legacy Liftoff
                        </a>
                        </li>
                      </ol>
                    </li>
                  </ol>
                </div>
              </div>
              <div className="col-md-4">
                <div className="siteMapUrl__list">
                  <h4 className="Pages-options">
                    Resources
                  </h4>
                  <ol className="tree-structure">
                    <li>
                      <span className="num">
                        3
                      </span>
                      <ol>
                        <li>
                        <span className="num">
                        3.1
                        </span>
                        {" "}
                        <a href="/blog/" title="Go to Blogs Page">
                        Blogs
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        3.2
                        </span>
                        {" "}
                        <a href="/Case-Studies.html" title="Go to Case Studies Page">
                        Case Studies
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        3.3
                        </span>
                        {" "}
                        <a href="/Help-guide.html" title="Go to Help Guides Page">
                        Help Guides
                        </a>
                        <ol>
                        <li>
                        <span className="num">
                        3.3.1
                        </span>
                        {" "}
                        <a href="/dashboard-overview.html" title="Go to Dashboard Overview Page">
                        Dashboard Overview
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        3.3.2
                        </span>
                        {" "}
                        <a href="/app-overview.html" title="Go to App Overview Page">
                        App Overview
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        3.3.3
                        </span>
                        {" "}
                        <a href="/alert-policy.html" title="Go to Alert Policy Overview Page">
                        Alert Policy Overview
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        3.3.4
                        </span>
                        {" "}
                        <a href="/monitoring-points.html" title="Go to Monitoring Points Page">
                        Monitoring Points
                        </a>
                        </li>
                        </ol>
                        </li>
                        <li>
                        <span className="num">
                        3.4
                        </span>
                        {" "}
                        <a href="/Documentation.html" title="Go to Documentation Page">
                        Documentation
                        </a>
                        </li>
                      </ol>
                    </li>
                  </ol>
                </div>
              </div>
              <div className="col-md-4">
                <div className="siteMapUrl__list">
                  <h4 className="Pages-options">
                    Company
                  </h4>
                  <ol className="tree-structure">
                    <li>
                      <span className="num">
                        4
                      </span>
                      <ol>
                        <li>
                        <span className="num">
                        4.1
                        </span>
                        {" "}
                        <a href="/contact-us.html" title="Go to Contact Page">
                        Contact
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        4.2
                        </span>
                        {" "}
                        <a href="/executiveleadership.html" title="Go to Leadership Page">
                        Leadership
                        </a>
                        </li>
                      </ol>
                    </li>
                  </ol>
                </div>
              </div>
              <div className="col-md-4">
                <div className="siteMapUrl__list">
                  <h4 className="Pages-options">
                    Legal
                  </h4>
                  <ol className="tree-structure">
                    <li>
                      <span className="num">
                        5
                      </span>
                      <ol>
                        <li>
                        <span className="num">
                        5.1
                        </span>
                        {" "}
                        <a href="/Privacy-policy.html" title="Go to Privacy Policy Page">
                        Privacy Policy
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        5.2
                        </span>
                        {" "}
                        <a href="/Term-condition.html" title="Go to Terms of Service Page">
                        Terms of Service
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        5.3
                        </span>
                        {" "}
                        <a href="/legalnotice.html" title="Go to Legal Notice Page">
                        Legal Notice
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        5.4
                        </span>
                        {" "}
                        <a href="/SiteMap.html" title="Go to Sitemap Page">
                        Sitemap
                        </a>
                        </li>
                        <li>
                        <span className="num">
                        5.5
                        </span>
                        {" "}
                        <a href="/legal/subprocessors.html" title="Go to Subprocessors Page">
                        Subprocessors
                        </a>
                        </li>
                      </ol>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
            <div className="row">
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
      <div className="modal fade" id="scrollableModal" tabIndex={-1} aria-labelledby="scrollableModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="technology_form">
              <button type="button" className="btn-close" style={{"float":"right"}} data-bs-dismiss="modal" aria-label="Close"></button>
              <div className="form_header text-center">
                <img className="img-reponsive medarchLogo img-fluid mb-3" width="200" height="70" src="/Images/Scout.webp" alt="Scout" itemProp="logo" title="Scout" />
                <p className="form_heading mb-3" style={{"color":"#0C6983","fontWeight":"700"}}>
                  Start your journey with Scout today!
                </p>
                <p className="form_para">
                  Have questions? Drop a note for our team and we’ll get back to you as soon as possible.
                </p>
              </div>
              <HubSpotForm region="na1" portalId="46858200" formId="cff9fb26-c5e0-4dc7-adb4-5802511c4d53" />
              <div className="box-logos mt-3">
                <div className="row justify-content-center align-items-center">
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    <img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" className="img-fluid" alt="gdpr logo" />
                  </div>
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    <img src="/Images/Ad-marketing/capterra2.svg" className="img-fluid" alt="Capterra award badge" />
                  </div>
                </div>
                <div className="cta-tag mt-3">
                  <p className="copyright">
                    © 2026, All Rights Reserved by Scout
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
