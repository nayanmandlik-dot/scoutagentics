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
import RecodeItHeroVisual from '../../../../components/recodeit/RecodeItHeroVisual';
import '../../../../components/recodeit/recodeit-hero.css';
import RecodeItCapabilities from '../../../../components/recodeit/RecodeItCapabilities';
import '../../../../components/recodeit/recodeit-capabilities.css';
import '../../../../components/recodeit/recodeit-approach.css';
import RecodeItFaq from '../../../../components/recodeit/RecodeItFaq';
import BlogCards from '../../../../components/sections/BlogCards';
import LiveProof from '../../../../components/sections/LiveProof';
import { CASES } from '../../../../data/case-stories';

export const metadata: Metadata = {
  title: 'RecodeIT — Legacy Application Modernization | Scout',
  description: "RecodeIT is Scout's AI-guided platform for legacy application modernization — turning source code into insights, documentation, and architecture maps.",
  keywords: 'legacy modernization, cobol modernization, legacy application modernization, ai code documentation',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Solutions/recodeIT.html' },
  openGraph: {
    title: 'RecodeIT — Legacy Application Modernization | Scout',
    description: "RecodeIT is Scout's AI-guided platform for legacy application modernization — ingest source code and turn it into structured insights, plain-language documentation, and architecture maps.",
    url: 'https://www.scoutagentics.com/Solutions/recodeIT.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
      secureUrl: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
      width: 1200,
      height: 630,
      type: 'image/png',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RecodeIT — Legacy Application Modernization | Scout',
    description: "RecodeIT is Scout's AI-guided platform for legacy application modernization — ingest source code and turn it into structured insights, plain-language documentation, and architecture maps.",
    images: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
  },
  other: { title: 'RecodeIT — Legacy Application Modernization | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href="/Images/Social/threesectioncommonbg.svg" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      <link rel="stylesheet" href="/site/css/case-study-footer.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="/site/css/modernizeit.css" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&display=swap" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Organization\",\n  \"name\": \"Scout\",\n  \"url\": \"https://www.scoutagentics.com/\",\n  \"logo\": \"https://www.scoutagentics.com/Images/Scout.webp\",\n  \"contactPoint\": {\n    \"@type\": \"ContactPoint\",\n    \"telephone\": \"770-614-8246 ext.1\",\n    \"contactType\": \"customer support\",\n    \"areaServed\": \"US\",\n    \"availableLanguage\": [\"English\"]\n  },\n  \"sameAs\": [\n    \"https://www.facebook.com/people/Scoutitai/61563679722770/\",\n    \"https://x.com/ScoutITAi_ANI\",\n    \"https://www.youtube.com/@ScoutAgentics\",\n    \"https://www.linkedin.com/company/99357118\"\n  ]\n}\n" }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-recodeIT">
      <div className="mit-page-bg">
        <section className="rch" id="main-content">
          <div className="rch-grid" aria-hidden="true"></div>
          <div className="rch-main">
            <div className="rch-copy">
              <div className="rch-badge">
                <span className="rch-dot" aria-hidden="true"></span>
                <h1>RecodeIT</h1>
                <span className="rch-sep" aria-hidden="true"></span>
                <small>Mainframe modernization</small>
              </div>
              <h2 className="rch-title">
                {"Understand your mainframe applications "}
                <em>Modernize with confidence.</em>
              </h2>
              <p className="rch-lead">
                RecodeIT helps your team analyze legacy COBOL applications, uncover improvement opportunities, and plan your next steps—from upgrades and refactoring on the mainframe to language conversion.
              </p>
              <ul className="rch-pts">
                <li>
                  <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                  Full legacy visibility
                </li>
                <li>
                  <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                  Automated docs &amp; mapping
                </li>
                <li>
                  <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                  Humans in the loop
                </li>
              </ul>
              <div className="rch-btns">
                <BookDemoButton type="button" className="rch-btn rch-btn-primary" title="Book a 30-min Call">
                  Schedule a Demo
                  <svg className="rch-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </BookDemoButton>
                <button type="button" className="rch-btn rch-btn-quiet" title="See How It Works" data-bs-toggle="modal" data-bs-target="#scrollableModal">
                  <span className="rch-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z" /></svg></span>
                  See How It Works
                </button>
              </div>
            </div>
            <RecodeItHeroVisual />
          </div>
        </section>
        <RecodeItCapabilities />
        <section className="rap">
          <div className="rap-wrap">
            <div className="rap-copy">
              <span className="rap-badge">
                <i className="fas fa-compass" aria-hidden="true"></i>
                Our Approach
              </span>
              <h2 className="rap-h2">
                Deterministic analysis.
                <br />
                <em>AI assistance with human oversight.</em>
              </h2>
              <p className="rap-text">
                Analysis is grounded in code, logs, and measurable data, with AI supporting explanations and recommendations.
              </p>
              <p className="rap-text">
                File masking removes sensitive company information before AI processing, and custom small language models provide targeted help.
              </p>
            </div>
            <div className="rap-box">
              <div className="rap-head">
                <span className="rap-shield" aria-hidden="true">
                  <i className="fas fa-shield-halved"></i>
                </span>
                <span className="rap-note">Raw company data is never sent to AI.</span>
                <span className="rap-live" aria-hidden="true"><i></i></span>
              </div>
              <ul className="rap-list">
                <li className="rap-item" style={{ '--i': 0 } as React.CSSProperties}>
                  <span className="rap-icon" aria-hidden="true" style={{ '--i': 0 } as React.CSSProperties}>
                    <i className="far fa-file-lines"></i>
                  </span>
                  <div>
                    <h3 className="rap-item-name">Code, logs, and measurable data</h3>
                    <p className="rap-item-desc">Deterministic analysis</p>
                  </div>
                </li>
                <li className="rap-item" style={{ '--i': 1 } as React.CSSProperties}>
                  <span className="rap-icon" aria-hidden="true" style={{ '--i': 1 } as React.CSSProperties}>
                    <i className="far fa-eye-slash"></i>
                  </span>
                  <div>
                    <h3 className="rap-item-name">File masking</h3>
                    <p className="rap-item-desc">Sensitive company information removed first</p>
                  </div>
                </li>
                <li className="rap-item" style={{ '--i': 2 } as React.CSSProperties}>
                  <span className="rap-icon" aria-hidden="true" style={{ '--i': 2 } as React.CSSProperties}>
                    <i className="fas fa-wand-magic-sparkles"></i>
                  </span>
                  <div>
                    <h3 className="rap-item-name">Custom small language models</h3>
                    <p className="rap-item-desc">Targeted explanations and recommendations</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <BlogCards
          title={<>Latest insights on <span>legacy applications</span></>}
          lead="Explore expert perspectives on hybrid environments, dependency visibility, and modernizing with less risk."
          slugs={['event-intelligence-system-for-hybrid-cloud-monitoring', 'bridging-the-gap-between-it-metrics-and-business-outcomes', 'ai-agent-governance-enterprise-framework']}
          ratio="16 / 9"
        />
        <LiveProof
          title={<>Real-world results <span>with RecodeIT</span></>}
          lead="Discover how teams use RecodeIT to understand legacy applications, identify performance improvement opportunities, and make informed decisions about their mainframe environments."
          stories={[CASES.monitoringCosts, CASES.hybrid, CASES.migration]}
        />
        <section className="mit-cta">
          <div className="container">
            <div className="mit-cta-card">
              <h2 className="mit-cta-heading">
                {"See RecodeIT "}
                <span className="mit-cta-accent">
                  in action
                </span>
              </h2>
              <p className="mit-cta-text">
                Discover how RecodeIT can help your team understand, improve, and modernize your mainframe applications.
              </p>
              <div className="mit-cta-buttons">
                <BookDemoButton type="button" className="btn mit-btn-primary" title="Book a 30-min Call">
                  {"Schedule a Demo "}
                  <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </BookDemoButton>
                {" "}
                <a href="/contact-us.html" className="btn mit-btn-secondary" title="Talk to an Expert">
                  Talk to an Expert
                </a>
              </div>
            </div>
          </div>
        </section>
        <RecodeItFaq />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n    {\n      \"@context\": \"https://schema.org\",\n      \"@type\": \"FAQPage\",\n      \"mainEntity\": [\n        {\n          \"@type\": \"Question\",\n          \"name\": \"What is RecodeIT?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"RecodeIT helps teams analyze legacy COBOL applications, understand dependencies, identify performance issues, and plan improvements.\"\n          }\n        },\n        {\n          \"@type\": \"Question\",\n          \"name\": \"How does RecodeIT help teams understand legacy code?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"RecodeIT provides code analysis, dependency mapping, application insights, and AI-assisted explanations to help developers understand existing applications.\"\n          }\n        },\n        {\n          \"@type\": \"Question\",\n          \"name\": \"Can RecodeIT help improve mainframe application performance?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"Yes. RecodeIT helps analyze job logs, CPU usage, and database calls to identify recurring issues and performance improvement opportunities.\"\n          }\n        },\n        {\n          \"@type\": \"Question\",\n          \"name\": \"Does RecodeIT support COBOL code refactoring and conversion?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"RecodeIT helps teams analyze existing COBOL applications and plan upgrades, refactoring, and language conversion according to their business needs.\"\n          }\n        },\n        {\n          \"@type\": \"Question\",\n          \"name\": \"How does RecodeIT protect sensitive company data?\",\n          \"acceptedAnswer\": {\n            \"@type\": \"Answer\",\n            \"text\": \"RecodeIT uses file masking to remove sensitive information before AI processing. Its approach is designed to prevent raw company data from being sent to AI.\"\n          }\n        }\n      ]\n    }\n    " }} />
      </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="Capterra Shortlist 2024 badge" />
      <GtmNoScript />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.hotjar} />
    </>
  );
}
