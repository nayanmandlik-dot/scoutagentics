import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import '../../../../components/sections/page-rhythm.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import { AssessmentHero, AssessmentLogos } from '../../../../components/assessment/AssessmentHero';
import SiteHeader from '../../../../components/ds/SiteHeader';
import HubSpotForm from '../../../../components/forms/HubSpotForm';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';
import BlogCards from '../../../../components/sections/BlogCards';
import LiveProof from '../../../../components/sections/LiveProof';
import { CASES } from '../../../../data/proof-stories';

export const metadata: Metadata = {
  title: 'Agentic Transformation Assessment | Scout',
  description: 'Get a full enterprise assessment of how your business can evolve into an agentic future in 6 weeks. Fully Funded by AWS!',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/assessment.html' },
  openGraph: {
    images: { url: 'https://www.scoutagentics.com/Images/Ad-marketing/ScoutITAi-thumbnail.png' },
  },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/assessment.css" />
      <link rel="stylesheet" href="/site/css/featurescss/feature-details1.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-assessment">
      <div className="assessment-bg-wrap">
        <AssessmentHero />
        <section className="assessment-content">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="assessment-info-card">
                  <h2 className="info-card-title">
                    Welcome to Scout Assessment
                  </h2>
                  <p>
                    {"If you've started exploring AI but are unsure how to scale beyond chatbots into real operational transformation, Scout provides a structured path forward. Our "}
                    <strong>
                      Agentic Transformation Assessment
                    </strong>
                    {", delivered over 6 weeks, evaluates your entire enterprise across "}
                    <strong>
                      73 capability domains
                    </strong>
                    {" to determine where AI agents can be best utilized for your business. We benchmark your current state and deliver a "}
                    <strong>
                      step-by-step roadmap to an Agentic Enterprise
                    </strong>
                    {", built natively on "}
                    <strong>
                      AWS Bedrock, Lambda, S3, and modern cloud architectures
                    </strong>
                    .
                  </p>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="why-assess-card">
                  <h2>
                    Why Assess?
                  </h2>
                  <div className="why-assess-item">
                    <div className="label">
                      Governed Agentic Platforms can deliver
                    </div>
                    <div className="value">
                      3X–10X operational efficiency gains
                    </div>
                  </div>
                  <div className="why-assess-item">
                    <div className="label">
                      Governed AI agents provide
                    </div>
                    <div className="value">
                      Continuous optimization across systems
                    </div>
                  </div>
                  <div className="why-assess-item">
                    <div className="label">
                      AWS + Bedrock enables
                    </div>
                    <div className="value">
                      Secure, scalable, enterprise-grade deployment
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <AssessmentLogos />
        </section>
        <BlogCards
          title={<>Latest insights <span>from Scout</span></>}
          lead="Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies."
          slugs={['bridging-the-gap-between-it-metrics-and-business-outcomes', 'promise-theory-for-achieving-iso-42001-compliance-in-agents', 'ai-agent-governance-enterprise-framework']}
          more
        />
        <LiveProof
          title={<>Proof that <span>reliability scoring</span> works</>}
          lead="See how teams use Scout's Reliability Intelligence Index (RI²) to unify metrics and prove business impact."
          stories={[CASES.analytics, CASES.reporting, CASES.continuity]}
        />
      </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Scout Demo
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
                  {"Have questions? Drop a note for our team and we'll get back to you as soon as possible."}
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
                    ©2026, All Rights Reserved by Scout
                  </p>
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
