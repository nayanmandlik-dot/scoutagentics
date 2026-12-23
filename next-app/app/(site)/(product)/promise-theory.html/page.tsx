import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import HubSpotForm from '../../../../components/forms/HubSpotForm';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import DemoRequestForm from '../../../../components/forms/DemoRequestForm';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import VideoModal from '../../../../components/interactive/VideoModal';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton, BookDemoLink } from '../../../../components/ds/BookDemo';
import EnterpriseBenefits from '../../../../components/promise-theory/EnterpriseBenefits';
import IsoAlignment from '../../../../components/promise-theory/IsoAlignment';
import MeetAgents from '../../../../components/promise-theory/MeetAgents';
import PromiseEngine from '../../../../components/promise-theory/PromiseEngine';
import WhatIsPromise from '../../../../components/promise-theory/WhatIsPromise';
import WhyItMatters from '../../../../components/promise-theory/WhyItMatters';
import BlogCards from '../../../../components/sections/BlogCards';
import LiveProof from '../../../../components/sections/LiveProof';
import { CASES } from '../../../../data/case-stories';

export const metadata: Metadata = {
  title: 'Promise Theory Engine | Scout AI Platform',
  description: 'Explore Promise Theory with Scout.The only agentic AI platform using Promise Theory for reliability, governance, and autonomous decision integrity.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/promise-theory.html' },
  other: { title: 'Promise Theory Engine - Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href="/Images/Social/threesectioncommonbg.svg" fetchPriority="high" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/promise-theory.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"VideoObject\",\n  \"name\": \"Promise Theory Engine | Scout AI Platform\",\n  \"description\": \"Explore Promise Theory with Scout. The only agentic AI platform using Promise Theory for reliability, governance, and autonomous decision integrity.\",\n  \"thumbnailUrl\": \"https://img.youtube.com/vi/9HclNHuzB7s/maxresdefault.jpg\",\n  \"uploadDate\": \"2025-01-01\",\n  \"contentUrl\": \"https://www.youtube.com/watch?v=9HclNHuzB7s\",\n  \"embedUrl\": \"https://www.youtube.com/embed/9HclNHuzB7s\",\n  \"publisher\": {\n    \"@type\": \"Organization\",\n    \"name\": \"Scout\",\n    \"url\": \"https://www.scoutagentics.com\"\n  }\n}\n" }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-promise-theory">
      <div className="promise-dark-wrap">
        <section className="promise-hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7 col-md-12 mb-4 mb-lg-0">
                <div className="hero-content">
                  <div className="hero-badge">
                    <span className="badge-dot"></span>
                    {" "}
                    <span className="badge-text">
                      New Promise Theory Engine
                    </span>
                  </div>
                  <h1 className="hero-headline">
                    Exploring Promise Theory?
                  </h1>
                  <h2 className="hero-subheadline">
                    See How Scout Brings It to Life.
                  </h2>
                  <p className="hero-description">
                    Exploring how to make AI decisions trustworthy? Scout is the only agentic AI platform using Promise Theory for reliability, governance, and autonomous decision integrity. Eliminate black-box anxiety.
                  </p>
                  <div className="hero-buttons">
                    <BookDemoLink className="btn btn-primary hero-btn-primary">
                      {" Book a Demo "}
                      <i className="fas fa-arrow-right ms-2" aria-hidden="true"></i>
                      {" "}
                    </BookDemoLink>
                    {" "}
                    <button type="button" className="btn btn-outline-primary hero-btn-secondary" data-bs-toggle="modal" data-bs-target="#youtubeVideoModal">
                      <i className="fas fa-play me-2" aria-hidden="true"></i>
                      {" See It in Action"}
                    </button>
                  </div>
                  <div className="hero-features">
                    <div className="feature-item">
                      <div className="feature-icon">
                        <i className="fa-solid fa-shield"></i>
                      </div>
                      <span>
                        Enterprise Grade
                      </span>
                    </div>
                    <div className="feature-item">
                      <div className="feature-icon">
                        <i className="fa-solid fa-award"></i>
                      </div>
                      <span>
                        ISO-Aligned Model
                      </span>
                    </div>
                    <div className="feature-item">
                      <div className="feature-icon">
                        <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      </div>
                      <span>
                        AI² Governance
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 col-md-12">
                <div className="hero-form-container diagonal-border">
                  <h3 className="form-heading">
                    Request a Demo
                  </h3>
                  <p className="form-subtext">
                    See the Promise Engine in action.
                  </p>
                  <DemoRequestForm />
                  <p className="form-privacy">
                    Your data is secure. No spam guarantees.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <WhatIsPromise />
        <PromiseEngine />
        <WhyItMatters />
        <IsoAlignment />
        <EnterpriseBenefits />
        <MeetAgents />
        <section className="transform-cta-section">
          <div className="container-fluid">
            <div className="container">
              <div className="transform-cta-content">
                <span className="transform-cta-badge">
                  READY TO START?
                </span>
                <h2 className="transform-cta-heading">
                  {"See Scout's Promise Engine in Action."}
                </h2>
                <p>
                  Stop guessing if your AI is working. Start verifying with Promise Theory.
                  <br />
                  Get a personalized walkthrough of the platform today.
                </p>
                <button type="button" className="btn transform-cta-btn" data-bs-toggle="modal" data-bs-target="#scrollableModal">
                  {"Book a free demo "}
                  <i className="fas fa-arrow-right ms-2" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </div>
        </section>
        <BlogCards
          title="Latest insights from scout"
          lead="Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies."
          slugs={['promise-theory-for-multi-agent-ai-systems', 'promise-theory-governing-agentic-ai-systems', 'promise-theory-for-agent-coordination-and-accountability']}
          ratio="1024 / 538"
          more
        />
        <LiveProof
          title={<>Proof that <span>Promise Theory</span> works</>}
          lead="See how teams use Scout's Promise Engine to govern, verify, and scale autonomous AI agents."
          stories={[CASES.agentDrift, CASES.iso42001, CASES.swarm]}
          ratio="16 / 9"
        />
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
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <div className="modal fade" id="promiseTrialModal" tabIndex={-1} aria-labelledby="promiseTrialModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="technology_form">
              <button type="button" className="btn-close" style={{"float":"right"}} data-bs-dismiss="modal" aria-label="Close"></button>
              <div className="form_header text-center">
                <img className="img-reponsive medarchLogo img-fluid mb-3" width="200" height="70" src="/Images/Scout.webp" alt="Scout" itemProp="logo" title="Scout" />
                <p className="form_heading mb-3" style={{"color":"#0C6983","fontWeight":"700"}}>
                  Request a Demo - See the Promise Engine in Action
                </p>
                <p className="trial-note">
                  <img src="/Images/Ad-marketing/check-circle.svg" alt="Check circle icon" aria-hidden="true" />
                   No credit card required  
                  <img src="/Images/Ad-marketing/check-circle.svg" alt="Check circle icon" aria-hidden="true" />
                    Get up and running in under 5 minutes
                </p>
                <p className="form_para">
                  Explore on your local environment or sample data
                </p>
              </div>
              <div id="promise-hubspot-form-container">
                <HubSpotForm region="na1" portalId="46858200" formId="bb1a7358-0272-49c1-9a3b-974e56546670" target="#promise-hubspot-form-container" />
              </div>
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
                    ©2026, All Rights Reserved by Scout
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <VideoModal title="See Scout Promise Engine in Action" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
