import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import SiteFooter from '../../../../components/site/SiteFooter';
import FaqSection from '../../../../components/sections/FaqSection';
import { SCRIPTS } from '../../../../lib/site-scripts';
import ScoreHero from '../../../../components/rpi/ScoreHero';
import WhatIsRi2 from '../../../../components/rpi/WhatIsRi2';
import RpiCalculator from '../../../../components/sections/RpiCalculator';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';
import BlogCards from '../../../../components/sections/BlogCards';
import LiveProof from '../../../../components/sections/LiveProof';
import { CASES } from '../../../../data/case-stories';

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
        <ScoreHero />
        <WhatIsRi2 />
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
        <BlogCards
          title="Latest insights from scout"
          lead="Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies."
          slugs={['complete-guide-to-ai-powered-network-monitoring', 'network-observability-vs-traditional-monitoring-2025-comparison', '10-signs-your-network-monitoring-needs-an-upgrade']}
          ratio="16 / 9"
          more
        />
        <LiveProof
          title={<>Proof that <span>reliability scoring</span> works</>}
          lead="See how teams use Scout's Reliability Intelligence Index to unify metrics and prove business impact."
          stories={[CASES.msp, CASES.maintenance, CASES.telecom]}
          ratio="16 / 9"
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
