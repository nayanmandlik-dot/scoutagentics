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
  title: 'Executive Leadership Team | Scout',
  description: 'Meet the Scout executive leadership team driving innovation in AI-powered cloud monitoring, reliability, and IT observability solutions.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace , Executive Leadership Team',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/executiveleadership.html' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/executiveleadership.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"AboutPage\",\n      \"@id\": \"https://www.scoutagentics.com/executiveleadership.html\",\n      \"url\": \"https://www.scoutagentics.com/executiveleadership.html\",\n      \"name\": \"Executive Leadership Team | Scout\",\n      \"description\": \"Meet the Scout executive leadership team driving innovation in AI-powered cloud monitoring, reliability, and IT observability solutions.\",\n      \"isPartOf\": { \"@id\": \"https://www.scoutagentics.com/#organization\" },\n      \"mainEntity\": [\n        { \"@id\": \"https://www.scoutagentics.com/executiveleadership.html#john-balsavage\" },\n        { \"@id\": \"https://www.scoutagentics.com/executiveleadership.html#justin-young\" },\n        { \"@id\": \"https://www.scoutagentics.com/executiveleadership.html#mark-burgess\" }\n      ]\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://www.scoutagentics.com/executiveleadership.html#john-balsavage\",\n      \"name\": \"John Balsavage\",\n      \"jobTitle\": \"President\",\n      \"description\": \"Leads company vision and strategic direction, bringing extensive experience in enterprise technology and business growth to Scout.\",\n      \"image\": \"https://www.scoutagentics.com/Images/team/John%20Headshot%202026%20(1).png\",\n      \"worksFor\": { \"@id\": \"https://www.scoutagentics.com/#organization\" },\n      \"sameAs\": [\"https://www.linkedin.com/in/john-balsavage-3b70107\"]\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://www.scoutagentics.com/executiveleadership.html#justin-young\",\n      \"name\": \"Justin Young\",\n      \"jobTitle\": \"Chief Technology Officer\",\n      \"description\": \"Oversees all technical architecture and engineering, building the scalable platform that powers Scout's reliability intelligence engine.\",\n      \"image\": \"https://www.scoutagentics.com/Images/team/Justin%20Young%20Headshot.jpg\",\n      \"worksFor\": { \"@id\": \"https://www.scoutagentics.com/#organization\" },\n      \"sameAs\": [\"https://www.linkedin.com/in/justin-young-6680a31a2\"]\n    },\n    {\n      \"@type\": \"Person\",\n      \"@id\": \"https://www.scoutagentics.com/executiveleadership.html#mark-burgess\",\n      \"name\": \"Mark Burgess\",\n      \"honorificPrefix\": \"Dr.\",\n      \"jobTitle\": \"Chief Science Officer\",\n      \"description\": \"Leads the scientific vision for trusted agentic AI, advancing Promise Theory and enhancing initiatives like AI\\u00b2 and RI² to make AI systems measurable, reliable, and aligned with emerging standards.\",\n      \"image\": \"https://www.scoutagentics.com/Images/team/mark%20burgees.jfif\",\n      \"worksFor\": { \"@id\": \"https://www.scoutagentics.com/#organization\" },\n      \"sameAs\": [\"https://www.linkedin.com/in/markburgessoslo\"]\n    }\n  ]\n}\n" }} />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-executiveleadership">
      <div className="el-page-bg">
        <section className="executive-hero-section">
          <div className="container-fluid px-0">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-lg-9 col-md-10 text-center hero-content">
                  <h1 className="executive-hero-title">
                    Executive Leadership
                  </h1>
                  <p className="executive-hero-subtitle">
                    Meet the Scout executive leadership team driving innovation in AI-powered reliability intelligence. Our leaders bring decades of experience in technology, science, and enterprise solutions.
                  </p>
                  <BookDemoButton type="button" className="hero-tour-btn" title="Schedule a Demo">
                    Take a Product Tour
                  </BookDemoButton>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="executive-team-section">
          <div className="container">
            <h2 className="visually-hidden">
              Meet Our Executive Leadership Team
            </h2>
            <div className="row g-4 mt-2 justify-content-center">
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="executive-card">
                  <div className="executive-card-img">
                    <img src="/Images/team/John%20Headshot%202026%20(1).png" alt="John Balsavage" className="img-fluid" fetchPriority="high" loading="eager" />
                  </div>
                  <div className="executive-card-body">
                    <h3 className="executive-card-name">
                      John Balsavage
                    </h3>
                    <p className="executive-card-role">
                      President
                    </p>
                    <p className="executive-card-desc">
                      Leads company vision and strategic direction, bringing extensive experience in enterprise technology and business growth to Scout.
                    </p>
                    <div className="executive-card-social">
                      <a href="https://www.linkedin.com/in/john-balsavage-3b70107" className="executive-social-icon" aria-label="LinkedIn" target="_blank">
                        {" "}
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#0C6983">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                        </svg>
                        {" "}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="executive-card">
                  <div className="executive-card-img">
                    <img src="/Images/team/Justin%20Young%20Headshot.jpg" alt="Justin Young" fetchPriority="high" loading="eager" />
                  </div>
                  <div className="executive-card-body">
                    <h3 className="executive-card-name">
                      Justin Young
                    </h3>
                    <p className="executive-card-role">
                      Chief Technology Officer
                    </p>
                    <p className="executive-card-desc">
                      {"Oversees all technical architecture and engineering, building the scalable platform that powers Scout's reliability intelligence engine."}
                    </p>
                    <div className="executive-card-social">
                      <a href="https://mx.linkedin.com/in/justin-young-6680a31a2" className="executive-social-icon" aria-label="LinkedIn" target="_blank">
                        {" "}
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#0C6983">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                        </svg>
                        {" "}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="executive-card">
                  <div className="executive-card-img">
                    <img src="/Images/team/mark%20burgees.jfif" alt="Mark Burgess" fetchPriority="high" loading="eager" />
                  </div>
                  <div className="executive-card-body">
                    <h3 className="executive-card-name">
                      Dr. Mark Burgess
                    </h3>
                    <p className="executive-card-role">
                      Chief Science Officer
                    </p>
                    <p className="executive-card-desc">
                      Leads the scientific vision for trusted agentic AI, advancing Promise Theory and enhacing initiatives like AI² and RI² to make AI systems measurable, reliable, and aligned with emerging standards.
                    </p>
                    <div className="executive-card-social">
                      <a href="https://no.linkedin.com/in/markburgessoslo" className="executive-social-icon" aria-label="LinkedIn" target="_blank">
                        {" "}
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#0C6983">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                        </svg>
                        {" "}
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
      <BackToTop />
      <GtmNoScript />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
