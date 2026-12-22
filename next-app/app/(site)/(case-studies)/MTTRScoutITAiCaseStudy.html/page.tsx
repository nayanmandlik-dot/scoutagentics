import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import SiteFooter from '../../../../components/site/SiteFooter';
import CaseStudyHero from '../../../../components/sections/CaseStudyHero';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Accelerating Retail MTTR with Scout and Dynatrace',
  description: "A national retailer cut MTTR and alert noise by layering Scout's agentic AI and RI² over Dynatrace, turning monitoring data into actionable reliability.",
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/MTTRScoutITAiCaseStudy.html' },
  openGraph: {
    title: 'Accelerating Retail MTTR with Scout and Dynatrace',
    description: 'By layering Scout’s agentic AI and RI² over Dynatrace, a national retailer cut MTTR and alert noise while turning telemetry into plain-language actions tied to checkout and revenue risk.',
    url: 'https://www.scoutagentics.com/MTTRScoutITAiCaseStudy.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/Case-study-6-meta.jpg',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Accelerating Retail MTTR with Scout and Dynatrace',
    description: 'By layering Scout’s agentic AI and RI² over Dynatrace, a national retailer cut MTTR and alert noise while turning telemetry into plain-language actions tied to checkout and revenue risk.',
    images: 'https://www.scoutagentics.com/Images/case-studies/Case-study-6-meta.jpg',
  },
  other: { title: 'Accelerating Retail MTTR with Scout and Dynatrace' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        { \"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.scoutagentics.com/\" },\n        { \"@type\": \"ListItem\", \"position\": 2, \"name\": \"Accelerating Retail MTTR with Scout and Dynatrace\" }\n      ]\n    },\n    {\n      \"@type\": \"Article\",\n      \"mainEntityOfPage\": {\n        \"@type\": \"WebPage\",\n        \"@id\": \"https://www.scoutagentics.com/MTTRScoutITAiCaseStudy.html\"\n      },\n      \"headline\": \"Accelerating Retail MTTR with Scout and Dynatrace\",\n      \"description\": \"A national retailer cut MTTR and alert noise by layering Scout's agentic AI and RI² over Dynatrace, turning monitoring data into actionable reliability.\",\n      \"image\": {\n        \"@type\": \"ImageObject\",\n        \"url\": \"https://www.scoutagentics.com/Images/case-studies/Case-study-6-meta.jpg\",\n        \"width\": 1200,\n        \"height\": 800\n      },\n      \"author\": {\n        \"@id\": \"https://www.scoutagentics.com/#organization\",\n        \"@type\": \"Organization\",\n        \"name\": \"Scout\",\n        \"url\": \"https://www.scoutagentics.com/\"\n      },\n      \"publisher\": {\n        \"@id\": \"https://www.scoutagentics.com/#organization\",\n        \"@type\": \"Organization\",\n        \"name\": \"Scout\",\n        \"logo\": {\n          \"@type\": \"ImageObject\",\n          \"url\": \"https://www.scoutagentics.com/Images/Scout.webp\"\n        }\n      },\n      \"datePublished\": \"2025-11-25\",\n      \"dateModified\": \"2026-09-23\"\n    }\n  ]\n}\n" }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-article" id="pg-MTTRScoutITAiCaseStudy">
      <div className="cs-page-bg">
        <CaseStudyHero
          breadcrumb="Accelerating Retail MTTR with Scout and Dynatrace"
          title="Accelerating Retail MTTR with Scout and Dynatrace"
          subtitle="Enhance retail MTTR faster using Scout and Dynatrace"
          date="Nov 24, 2025"
        />
        <section className="Dashboard-overview-section">
          <div className="container">
            <div className="dashboard-title pt-3 cs-shortdesc cs-short">
              <div className="row align-items-center g-4">
                <div className="col-lg-6">
                  <h2>
                    Short Description
                  </h2>
                  <p>
                    An omnichannel retailer combined Dynatrace with Scout’s agentic AI and RI² reliability model to convert raw telemetry into plain-language guidance and safe automations. The integrated approach shortened triage, reduced noise, and gave leaders clear narratives that tied technical incidents directly to checkout health and revenue risk.
                  </p>
                </div>
                <div className="col-lg-6">
                  <img src="/Images/case-studies/Case-study-6-meta.jpg" alt="Retail store with Scout Automation graphic showing MTTR drop and successful checkouts rising." className="sd-img" />
                </div>
              </div>
            </div>
            <div className="dashboard-title">
              <h2>
                Problem Statement
              </h2>
              <p>
                Despite mature full-stack monitoring in Dynatrace, incident response remained slow during promotions and regional spikes. Signals were fragmented across application, network, and cloud layers, and alert volume obscured what truly mattered. Executives wanted non-technical visibility into what had broken, who was affected, and which actions would stop revenue leakage without forcing teams to translate dashboards into business language.
              </p>
            </div>
            <div className="dashboard-title">
              <h2>
                {"Scope & KPIs"}
              </h2>
              <p>
                The initial scope focused on e-commerce APIs, payment services, CDN edges in two regions, and in-store POS gateways. KPIs included checkouts per minute, payment success rate, API p95 latency, and regional error budgets. Each KPI was tied to an RI² bucket so that technical drift immediately reflected as business-relevant reliability movement.
              </p>
            </div>
            <div className="dashboard-title">
              <h2>
                Architecture
              </h2>
              <span>
                <b>
                  {"Data Ingest & Normalization :"}
                </b>
              </span>
              <p>
                Dynatrace problem notifications and key metrics stream to Scout via secure webhooks/APIs. Scout enriches and maps telemetry to a 13-bucket RI² so all signals roll up to one reliability score.
              </p>
              <img src="/Images/case-studies/mttrarchitecture.jpg" alt="Dynatrace–Scout architecture diagram showing data flow to RI² 98/100 and automated runbooks" className="img-fluid" fetchPriority="high" loading="eager" />
              <br />
              <span>
                <b>
                  {"Integration & Data Mapping :"}
                </b>
              </span>
              <p>
                Dynatrace entities/tags (services, zones, regions) align to RI² buckets, while business KPIs (checkouts/min, POS success) are joined on shared keys. Every event retains traceability to Dynatrace problem IDs for one-click deep dives.
              </p>
              <span>
                <b>
                  {"Analysis & Automation :"}
                </b>
              </span>
              <p>
                Blender applies Six Sigma to surface meaningful shifts and cut noise; Trender (KAMA) flags drift vs. 100-day baselines; Predictor runs Monte Carlo to estimate ROI of changes. Agentic runbooks propose or auto-execute low-risk fixes with rollbacks and audit trails.
              </p>
            </div>
            <div className="dashboard-title">
              <h2>
                {"Results & Outcomes"}
              </h2>
              <p>
                During the initial adoption period, mean time to resolve for the top five checkout-critical services decreased by [X%], from [baseline] to [new]. Alert noise dropped by [Y%] while true-positive detection was maintained or improved. RI² increased by [Δ] points during campaigns, and the retailer saw higher successful checkouts at peak, with a conversion uplift of [Δ bps] on promotion days. These results were validated through Dynatrace timelines, matched traffic cohorts, and post-incident analyses, and informed the next phase of reliability investments using Predictor’s forward-looking scenarios.
              </p>
            </div>
            <div className="dashboard-title">
              <h2>
                {"Change Management & Adoption"}
              </h2>
              <p>
                Operations teams received concise incident narratives in their existing collaboration channels, while executives saw a weekly reliability brief highlighting RI² trends, business risk, and proposed remediations. Runbooks were documented with success criteria and rollback steps, and early wins were showcased to reinforce confidence. Training emphasized interpreting RI² movements, trusting Blender’s statistical signals, and using Predictor to compare options before scheduling changes during maintenance windows.
              </p>
            </div>
            <div className="dashboard-title">
              <h2>
                {"TCO & Operational Efficiency"}
              </h2>
              <p>
                The program built on the existing Dynatrace investment, requiring only minimal integration through standard webhooks and APIs. This approach reduced upfront costs and risk. By decreasing noise and speeding up resolution, the program led to fewer escalations and shorter war rooms, lowering operational labor hours. Automation, implemented with guardrails and staged approvals, helped control rollback costs. The cloud-native design enabled scalable telemetry and feature expansion without the need for disruptive platform changes. Executive adoption increased as RI² and narrative summaries presented reliability in business terms, accelerating time-to-value.
              </p>
            </div>
            <div className="dashboard-title">
              <h2>
                Lessons Learned
              </h2>
              <p>
                Success depended on mapping a concise set of business KPIs, such as checkouts per minute and POS success rate, to RI² from day one, ensuring that every incident could be expressed in terms of its business impact. Clean tagging and namespace standards simplified alignment between Dynatrace entities and RI² buckets. Introducing automation in phases, starting with recommendations, moving to human-approved actions, and then to auto-execution for clearly reversible changes, built trust without slowing response. Establishing a clear pre-rollout baseline for MTTR and noise made impact measurement credible and sped up budget approvals.
              </p>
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
      <ContactModal logo="/Images/ScoutIT-AI-Main-Logo.svg" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
