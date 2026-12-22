import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import SiteFooter from '../../../../components/site/SiteFooter';
import FaqSection from '../../../../components/sections/FaqSection';
import ProofStories from '../../../../components/sections/ProofStories';
import { SCRIPTS } from '../../../../lib/site-scripts';
import RpiCalculator from '../../../../components/sections/RpiCalculator';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Reliability Intelligence Index (RI²) | Scout Agentics',
  description: "Explore Scout's Reliability Intelligence Index (RI²), a unified reliability score that measures infrastructure health, tracks performance, and helps teams identify potential issues.",
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/feature/RPI-index.html' },
  openGraph: {
    title: 'Reliability Intelligence Index (RI²) | Scout Agentics',
    description: "Explore Scout's Reliability Intelligence Index (RI²), a unified reliability score that measures infrastructure health, tracks performance, and helps teams identify potential issues.",
    url: 'https://www.scoutagentics.com/feature/RPI-index.html',
    siteName: 'Scout',
    type: 'website',
    images: { url: 'https://www.scoutagentics.com/Images/Usecases-feature/feature/RI²/Reliability%20Path%20Index1.png' },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reliability Intelligence Index (RI²) | Scout Agentics',
    description: "Explore Scout's Reliability Intelligence Index (RI²), a unified reliability score that measures infrastructure health, tracks performance, and helps teams identify potential issues.",
    images: 'https://www.scoutagentics.com/Images/Usecases-feature/feature/RI²/Reliability%20Path%20Index1.png',
  },
  other: { title: 'Reliability Intelligence Index (RI²) | Scout Agentics' },
};

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href="/Images/Social/threesectioncommonbg.svg" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/featurescss/feature-details1.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-RPI-index">
      <div className="rpi-dark-wrap">
        <section className="rpi-hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12 rpi-hero-left">
                <div className="rpi-hero-badge">
                  <i className="fa-solid fa-arrow-trend-up"></i>
                  <h1 className="rpi-badge-text">
                    Core Feature - Reliability Intelligence Index
                  </h1>
                </div>
                <h2 className="rpi-hero-title">
                  Reliability Intelligence Index
                </h2>
                <p className="rpi-hero-description">
                  {"A unified, real-time reliability score that transforms complex infrastructure metrics into a single, actionable number. "}
                  <strong>
                    Make faster decisions, prevent incidents,
                  </strong>
                  {" and prove the value of your reliability investments."}
                </p>
                <ul className="rpi-hero-features">
                  <li>
                    <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                    {" "}
                    <span>
                      Single metric for all stakeholders
                    </span>
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                    {" "}
                    <span>
                      Real-time visibility into system health
                    </span>
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                    {" "}
                    <span>
                      Predict and prevent incidents before they occur
                    </span>
                  </li>
                </ul>
              </div>
              <div className="col-lg-6 col-md-12 rpi-hero-right">
                <div className="rpi-score-card">
                  <div className="rpi-score-header">
                    {"YOUR TEAM'S RI² SCORE"}
                  </div>
                  <div className="rpi-circle-wrapper">
                    <svg className="rpi-circle-progress" viewBox="0 0 200 200">
                      <circle className="rpi-circle-bg" cx="100" cy="100" r="90" fill="none" stroke="#E0E0E0" strokeWidth="12"></circle>
                      <circle className="rpi-circle-fill" cx="100" cy="100" r="90" fill="none" stroke="#0C6983" strokeWidth="12" strokeLinecap="round" strokeDasharray="560" strokeDashoffset="16.96" transform="rotate(-90 100 100)"></circle>
                    </svg>
                    <div className="rpi-circle-content">
                      <div className="rpi-circle-number">
                        97
                      </div>
                      <div className="rpi-circle-label">
                        RI² SCORE
                      </div>
                    </div>
                  </div>
                  <div className="rpi-metrics-row">
                    <div className="rpi-metric-item">
                      <div className="rpi-metric-value">
                        97
                      </div>
                      <div className="rpi-metric-label">
                        RI² Score
                      </div>
                    </div>
                    <div className="rpi-metric-item">
                      <div className="rpi-metric-value">
                        99.9%
                      </div>
                      <div className="rpi-metric-label">
                        Uptime
                      </div>
                    </div>
                    <div className="rpi-metric-item">
                      <div className="rpi-metric-value">
                        15min
                      </div>
                      <div className="rpi-metric-label">
                        Avg MTTR
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="rpi-what-section">
          <div className="container">
            <div className="rpi-what-header">
              <h2 className="rpi-what-title">
                What is RI²?
              </h2>
              <p className="rpi-what-description">
                {"The Reliability Intelligence Index (RI²) is a comprehensive score (0-100) that measures your infrastructure's reliability health by analyzing multiple factors in real-time."}
              </p>
            </div>
            <div className="row rpi-feature-cards">
              <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
                <div className="rpi-feature-card">
                  <div className="rpi-feature-icon">
                    <i className="fas fa-bullseye" aria-hidden="true"></i>
                  </div>
                  <h3 className="rpi-feature-title">
                    Unified Metric
                  </h3>
                  <p className="rpi-feature-text">
                    Combines uptime, MTTR, incident frequency, and system performance into one easy-to-understand number that everyone can track.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
                <div className="rpi-feature-card">
                  <div className="rpi-feature-icon">
                    <i className="fas fa-bolt" aria-hidden="true"></i>
                  </div>
                  <h3 className="rpi-feature-title">
                    Real-Time Updates
                  </h3>
                  <p className="rpi-feature-text">
                    Your RI² score updates continuously as your infrastructure changes, giving you instant visibility into reliability trends and anomalies.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
                <div className="rpi-feature-card">
                  <div className="rpi-feature-icon">
                    <i className="fas fa-shield-alt" aria-hidden="true"></i>
                  </div>
                  <h3 className="rpi-feature-title">
                    Predictive Power
                  </h3>
                  <p className="rpi-feature-text">
                    AI-powered analysis predicts potential issues before they impact your RI², allowing you to take proactive action and maintain high reliability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="rpi-how-section">
          <div className="container">
            <div className="rpi-how-header">
              <h2 className="rpi-how-title">
                How RI² Works
              </h2>
              <p className="rpi-how-description">
                Scout calculates your RI² by analyzing multiple reliability factors with weighted importance
              </p>
            </div>
            <div className="row rpi-factor-cards">
              <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
                <div className="rpi-factor-card">
                  <div className="rpi-factor-percentage">
                    30%
                  </div>
                  <h3 className="rpi-factor-title">
                    System Uptime
                  </h3>
                  <p className="rpi-factor-text">
                    Availability across all services
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
                <div className="rpi-factor-card">
                  <div className="rpi-factor-percentage">
                    25%
                  </div>
                  <h3 className="rpi-factor-title">
                    MTTR
                  </h3>
                  <p className="rpi-factor-text">
                    Time to resolve incidents
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
                <div className="rpi-factor-card">
                  <div className="rpi-factor-percentage">
                    25%
                  </div>
                  <h3 className="rpi-factor-title">
                    Incident Frequency
                  </h3>
                  <p className="rpi-factor-text">
                    Number of incidents per month
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
                <div className="rpi-factor-card">
                  <div className="rpi-factor-percentage">
                    20%
                  </div>
                  <h3 className="rpi-factor-title">
                    Performance
                  </h3>
                  <p className="rpi-factor-text">
                    Response times and errors
                  </p>
                </div>
              </div>
            </div>
            <div className="row mt-4">
              <div className="col-12">
                <div className="rpi-custom-card">
                  <div className="rpi-custom-icon">
                    <i className="fas fa-shield-alt" aria-hidden="true"></i>
                  </div>
                  <div className="rpi-custom-content">
                    <h3 className="rpi-custom-title">
                      Customizable Weighting
                    </h3>
                    <p className="rpi-custom-text">
                      Every organization is different. Scout allows you to customize the weight of each factor based on what matters most to your business and industry.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <RpiCalculator />
        <section className="latest-insights py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="success-section-title">
                Latest insights
                <br />
                from scout
              </h2>
              <p className="success-section-description">
                Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies.
              </p>
            </div>
            <div className="row g-4 align-items-stretch insights-grid">
              <div className="col-md-7">
                <a href="/blog/complete-guide-to-ai-powered-network-monitoring/" className="blog-card featured-blog-card h-100">
                  {" "}
                  <img src="/Images/blog-feature/blog1.jpg" className="card-img-top" alt="Complete Guide to AI-Powered Network Monitoring" loading="lazy" />
                  <div className="card-body">
                    <span className="badge blog-category-badge align-self-start">
                      Network Observability
                    </span>
                    <h3 className="card-title pt-3">
                      Complete Guide to AI-Powered Network Monitoring
                    </h3>
                    <small className="blog-published-date">
                      Sep 12, 2025
                    </small>
                    {" "}
                    <span className="read-link">
                      {"Read blog   "}
                      <i className="fa-solid fa-arrow-right" style={{"color":"#0c6983"}}></i>
                    </span>
                  </div>
                </a>
              </div>
              <div className="col-md-5">
                <div className="d-flex flex-column h-100 gap-4 insights-side">
                  <a href="/blog/network-observability-vs-traditional-monitoring-2025-comparison/" className="blog-card compact-blog-card">
                    <div className="card-body">
                      <span className="badge blog-category-badge align-self-start">
                        Network Observability
                      </span>
                      <h3 className="card-title pt-2">
                        Network Observability vs Traditional Monitoring: 2025 Comparison
                      </h3>
                      <span className="read-link">
                        {"Read blog   "}
                        <i className="fa-solid fa-arrow-right" style={{"color":"#0c6983"}}></i>
                      </span>
                    </div>
                  </a>
                  {" "}
                  <a href="/blog/10-signs-your-network-monitoring-needs-an-upgrade/" className="blog-card compact-blog-card">
                    <div className="card-body">
                      <span className="badge blog-category-badge align-self-start">
                        Network Observability
                      </span>
                      <h3 className="card-title pt-2">
                        10 Signs Your Network Monitoring Needs an Upgrade
                      </h3>
                      <span className="read-link">
                        {"Read blog   "}
                        <i className="fa-solid fa-arrow-right" style={{"color":"#0c6983"}}></i>
                      </span>
                    </div>
                  </a>
                  {" "}
                  <a href="/blog/" className="btn btn-primary view-more-btn insights-view-more">
                    {" View more blogs  "}
                    <i className="fa-solid fa-arrow-right"></i>
                    {" "}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <ProofStories
          topic="reliability scoring"
          description="See how teams use Scout's Reliability Intelligence Index to unify metrics and prove business impact."
          stories={[
            { href: '/sladrivenreliabilitycasestudy.html', image: '/Images/case-studies/meta-image-rpi-case-study-5.jpg', imageAlt: 'SLA-Driven Reliability Insights for MSPs', title: 'SLA-Driven Reliability Insights for MSPs', text: "A growing MSP used Scout's RI² score and AI-driven insights to standardize reliability reporting across cloud, networks, and apps." },
            { href: '/predictivemaintenancecasestudy.html', image: '/Images/case-studies/meta-image-rpi-case-study-7.jpg', imageAlt: 'Predictive Maintenance with AI Observability', title: 'Predictive Maintenance with AI Observability', text: "A manufacturer used Scout's RI² Index and AI reliability analytics to predict failures, cut downtime, and align ops with business risk." },
          ]}
          featured={{ href: '/chaostoclaritycasestudy.html', image: '/Images/case-studies/meta-image-rpi-case-study-10.jpg', imageAlt: 'Telecom IT Simplification with AI Observability', title: 'Telecom IT Simplification with AI Observability', text: 'See how a telecom provider unified tool sprawl into one Reliability Intelligence Index (RI² score), cut alert noise, and sped up RCA with Scout.' }}
        />
        <FaqSection
          description="Get answers to common questions about Scout and our network monitoring platform."
          items={[
            { question: 'What makes Scout different from other monitoring platforms?', answer: "Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Intelligence Index (RI²) in a single dashboard. Our AI doesn't just alert you—it predicts issues before they happen and recommends fixes." },
            { question: 'What is the 5 Whys method and how does Scout use it?', answer: 'The 5 Whys is a root cause analysis method used to identify the underlying cause of an incident by repeatedly asking why an issue occurred. Scout helps IT teams apply the 5 Whys approach to infrastructure incidents by analyzing logs, metrics, and performance data to identify root causes faster and recommend actionable solutions.' },
            { question: 'How do I get started with Scout', answer: "Getting started is simple. Schedule a free RI² assessment with our team, and we'll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools." },
            { question: 'Do I need to replace my existing monitoring tools?', answer: 'No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.' },
            { question: 'How much can I actually save with Scout', answer: 'Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.' },
            { question: 'Is my data secure?', answer: "Absolutely. Security is our top priority. Scout uses enterprise-grade encryption for data in transit and at rest. We're SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information." },
            { question: 'Can I use Scout for compliance and SLA reporting?', answer: 'Yes, Scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Intelligence Index (RI²) gives you a single metric to track service reliability across all your infrastructure.' },
          ]}
        />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"FAQPage\",\n  \"mainEntity\": [\n    {\n      \"@type\": \"Question\",\n      \"name\": \"What makes Scout different from other monitoring platforms?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Intelligence Index (RI²) in a single dashboard. Our AI doesn't just alert you—it predicts issues before they happen and recommends fixes.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How does Scout intelligence work?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Scout uses advanced machine learning algorithms to analyze patterns in your infrastructure data. It learns from historical incidents, identifies anomalies, and predicts potential issues before they impact your services. The AI continuously improves its accuracy by learning from your environment's unique characteristics.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How do I get started with Scout\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Getting started is simple. Schedule a free RI² assessment with our team, and we'll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Do I need to replace my existing monitoring tools?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How much can I actually save with Scout\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Is my data secure?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Absolutely. Security is our top priority. Scout uses enterprise-grade encryption for data in transit and at rest. We're SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Can I use Scout for compliance and SLA reporting?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Yes, Scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Intelligence Index (RI²) gives you a single metric to track service reliability across all your infrastructure.\"\n      }\n    }\n  ]\n}\n" }} />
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
