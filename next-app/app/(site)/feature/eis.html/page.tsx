import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import BuiltOnAi from '../../../../components/eis/BuiltOnAi';
import BusinessOutcomes from '../../../../components/eis/BusinessOutcomes';
import CoreCapabilities from '../../../../components/eis/CoreCapabilities';
import FaqSplit from '../../../../components/eis/FaqSplit';
import GetStarted from '../../../../components/eis/GetStarted';
import HowItWorks from '../../../../components/eis/HowItWorks';
import IndustrySelector from '../../../../components/eis/IndustrySelector';
import TestimonialDeck from '../../../../components/eis/TestimonialDeck';
import WhatIsEventIntelligence from '../../../../components/eis/WhatIsEventIntelligence';
import SiteHeader from '../../../../components/ds/SiteHeader';
import SiteFooter from '../../../../components/site/SiteFooter';
import ProofStories from '../../../../components/sections/ProofStories';
import TopicInsights from '../../../../components/sections/TopicInsights';
import { SCRIPTS } from '../../../../lib/site-scripts';
import VideoModal from '../../../../components/interactive/VideoModal';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoLink } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Event Intelligence Platform | Scout',
  description: 'Turn every event into actionable intelligence. Event Intelligence System correlates, analyzes, and prioritizes millions of infrastructure events in real time.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/feature/eis.html' },
  other: { title: 'Event Intelligence Platform | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/featurescss/eis.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"VideoObject\",\n  \"name\": \"Event Intelligence Platform | Scout\",\n  \"description\": \"Turn every event into actionable intelligence. Event Intelligence System correlates, analyzes, and prioritizes millions of infrastructure events in real time.\",\n  \"thumbnailUrl\": \"https://img.youtube.com/vi/9HclNHuzB7s/maxresdefault.jpg\",\n  \"uploadDate\": \"2025-01-01\",\n  \"contentUrl\": \"https://www.youtube.com/watch?v=9HclNHuzB7s\",\n  \"embedUrl\": \"https://www.youtube.com/embed/9HclNHuzB7s\",\n  \"publisher\": {\n    \"@type\": \"Organization\",\n    \"name\": \"Scout\",\n    \"url\": \"https://www.scoutagentics.com\"\n  }\n}\n" }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-eis">
      <div className="eis-dark-wrap">
        <section className="eis-hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12 eis-hero-left">
                <div className="eis-hero-badge">
                  <i className="fas fa-cog eis-badge-icon" aria-hidden="true"></i>
                  <h1 className="eis-badge-text">
                    Event Intelligence Platform
                  </h1>
                </div>
                <h2 className="eis-hero-title">
                  {"Turn Every Event Into "}
                  <span className="eis-hero-title-accent">
                    Actionable Intelligence
                  </span>
                </h2>
                <p className="eis-hero-description">
                  Event Intelligence System (EIS) correlates, analyzes, and prioritizes millions of infrastructure events in real time—eliminating noise and surfacing only what truly impacts your business.
                </p>
                <div className="eis-hero-buttons">
                  <BookDemoLink className="btn eis-btn-primary">
                    {" Book a Demo "}
                    <i className="fas fa-arrow-right ms-2" aria-hidden="true"></i>
                    {" "}
                  </BookDemoLink>
                  {" "}
                  <button type="button" className="btn eis-btn-secondary" data-bs-toggle="modal" data-bs-target="#youtubeVideoModal">
                    <i className="fas fa-play me-2" aria-hidden="true"></i>
                    {" View Platform Overview"}
                  </button>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 eis-hero-right">
                <div className="eis-correlation-card">
                  <div className="eis-card-header">
                    <h2 className="eis-card-title">
                      Event Correlation
                    </h2>
                    <span className="eis-status-badge">
                      {" "}
                      <span className="eis-status-dot"></span>
                      {" Active "}
                    </span>
                  </div>
                  <div className="eis-data-entries">
                    <div className="eis-data-entry">
                      <div className="eis-entry-icon">
                        <i className="fas fa-database" aria-hidden="true"></i>
                      </div>
                      <div className="eis-entry-content">
                        <div className="eis-entry-label">
                        Network Events
                        </div>
                        <div className="eis-entry-value">
                        3,247 events/min
                        </div>
                      </div>
                    </div>
                    <div className="eis-data-entry">
                      <div className="eis-entry-icon">
                        <i className="fas fa-file-alt" aria-hidden="true"></i>
                      </div>
                      <div className="eis-entry-content">
                        <div className="eis-entry-label">
                        Application Logs
                        </div>
                        <div className="eis-entry-value">
                        1,892 events/min
                        </div>
                      </div>
                    </div>
                    <div className="eis-data-entry">
                      <div className="eis-entry-icon">
                        <i className="fas fa-cloud" aria-hidden="true"></i>
                      </div>
                      <div className="eis-entry-content">
                        <div className="eis-entry-label">
                        Infrastructure Metrics
                        </div>
                        <div className="eis-entry-value">
                        5,124 events/min
                        </div>
                      </div>
                    </div>
                    <div className="eis-data-entry">
                      <div className="eis-entry-icon">
                        <i className="fas fa-check-circle" aria-hidden="true"></i>
                      </div>
                      <div className="eis-entry-content">
                        <div className="eis-entry-label">
                        Correlated Incidents
                        </div>
                        <div className="eis-entry-value">
                        85% noise reduction
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <WhatIsEventIntelligence />
        <section className="eis-problem-section">
          <div className="container">
            <div className="eis-problem-header">
              <div className="eis-problem-badge">
                <i className="fas fa-question-circle" aria-hidden="true"></i>
                {" "}
                <span>
                  The Problem
                </span>
              </div>
              <h2 className="eis-problem-title">
                The Problem With Traditional Monitoring
              </h2>
              <p className="eis-problem-subtitle">
                Disconnected alerts create more problems than they solve.
              </p>
            </div>
            <div className="row g-4 eis-problem-cards">
              <div className="col-lg-3 col-md-6">
                <div className="eis-problem-card">
                  <div className="eis-problem-card-icon">
                    <i className="fas fa-exclamation-triangle" aria-hidden="true"></i>
                  </div>
                  <p className="eis-problem-card-title">
                    Too Many Alerts
                  </p>
                  <p className="eis-problem-card-description">
                    Thousands of disconnected alerts create alert fatigue. Teams spend more time filtering noise than solving problems.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="eis-problem-card">
                  <div className="eis-problem-card-icon">
                    <i className="fas fa-layer-group" aria-hidden="true"></i>
                  </div>
                  <p className="eis-problem-card-title">
                    No Context
                  </p>
                  <p className="eis-problem-card-description">
                    Events lack dependency and business impact mapping. You see symptoms but not the underlying cause or blast radius.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="eis-problem-card">
                  <div className="eis-problem-card-icon">
                    <i className="fas fa-clock" aria-hidden="true"></i>
                  </div>
                  <p className="eis-problem-card-title">
                    Slow Root Cause Detection
                  </p>
                  <p className="eis-problem-card-description">
                    Teams manually correlate data across tools. Root cause analysis takes hours instead of minutes, extending MTTR dramatically.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="eis-problem-card">
                  <div className="eis-problem-card-icon">
                    <i className="fas fa-bullseye" aria-hidden="true"></i>
                  </div>
                  <p className="eis-problem-card-title">
                    Reactive Operations
                  </p>
                  <p className="eis-problem-card-description">
                    Issues are resolved after impact, not before. No predictive intelligence means constant firefighting and customer-facing incidents.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <BuiltOnAi />
        <GetStarted />
        <HowItWorks />
        <CoreCapabilities />
        <BusinessOutcomes />
        <IndustrySelector />
        <TestimonialDeck />
        <TopicInsights
          featured={{ href: '/blog/what-is-an-event-intelligence-system-for-it-operations/', category: 'Event Intelligence System', title: 'What is an Event Intelligence System for IT Operations?', image: '/blog/wp-content/uploads/2026/04/metaimage-eis1-1024x538.jpg', imageAlt: 'What is an Event Intelligence System for IT Operations?' }}
          posts={[
            { href: '/blog/event-intelligence-systems-vs-aiops-platforms-2026/', category: 'Event Intelligence System', title: 'Event Intelligence Systems vs AIOps Platforms in 2026' },
            { href: '/blog/event-intelligence-system-that-eliminates-alert-fatigue/', category: 'Event Intelligence System', title: 'An Event Intelligence System That Eliminates Alert Fatigue' },
          ]}
        />
        <ProofStories
          topic="event intelligence"
          description="See how teams use Scout's Event Intelligence System to cut alert noise and prevent costly outages."
          stories={[
            { href: '/eisfintechcasestudy.html', image: '/Images/case-studies/meta-image-eis-case-study-8.webp', imageAlt: 'Event Intelligence Systems Prevent Outages for FinTech', title: 'Event Intelligence Systems Prevent Outages for FinTech', text: "Scout's Event Intelligence System helped a FinTech cut MTTR by 71%, avoid four major outages, and save $6.4M with AI event correlation." },
            { href: '/eistoolstoplatformcasestudy.html', image: '/Images/case-studies/meta-image-eis-case-study-10.webp', imageAlt: 'Event Intelligence Systems: From 50 Tools to One Platform', title: 'Event Intelligence Systems: From 50 Tools to One Platform', text: 'See how event intelligence systems unify 50+ monitoring tools into one platform for faster incident response and reduced alert noise.' },
          ]}
          featured={{ href: '/eiscutalertcasestudy.html', image: '/Images/case-studies/meta-image-eis-case-study-1.png', imageAlt: 'How Event Intelligence System Cut Alert Noise by 97%', title: 'How Event Intelligence System Cut Alert Noise by 97%', text: 'Discover how the Event Intelligence System reduced alert noise by 97% with smarter event correlation and faster issue detection.' }}
        />
        <FaqSplit />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"FAQPage\",\n  \"mainEntity\": [\n    {\n      \"@type\": \"Question\",\n      \"name\": \"What makes Scout different from other monitoring platforms?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Intelligence Index (RI²) in a single dashboard. Our AI doesn't just alert you—it predicts issues before they happen and recommends fixes.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How does Scout intelligence work?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Scout uses advanced machine learning algorithms to analyze patterns in your infrastructure data. It learns from historical incidents, identifies anomalies, and predicts potential issues before they impact your services. The AI continuously improves its accuracy by learning from your environment's unique characteristics.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How do I get started with Scout\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Getting started is simple. Schedule a free RI² assessment with our team, and we'll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Do I need to replace my existing monitoring tools?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How much can I actually save with Scout\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Is my data secure?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Absolutely. Security is our top priority. Scout uses enterprise-grade encryption for data in transit and at rest. We're SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Can I use Scout for compliance and SLA reporting?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Yes, Scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Intelligence Index (RI²) gives you a single metric to track service reliability across all your infrastructure.\"\n      }\n    }\n  ]\n}\n" }} />
      </main>
      <SiteFooter />
      <VideoModal title="View Platform Overview" />
      <BackToTop startHidden />
      <GtmNoScript />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
