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
import Icon from '../../../../components/ds/Icon';
import AgentTabs from '../../../../components/healthcare/AgentTabs';
import { AssessLines, CloudArt, LockArt } from '../../../../components/healthcare/AssessArt';
import BlogCards from '../../../../components/sections/BlogCards';
import DraftFlow from '../../../../components/healthcare/DraftFlow';
import LiveProof from '../../../../components/sections/LiveProof';
import ReviewSteps from '../../../../components/healthcare/ReviewSteps';
import StartPaths from '../../../../components/healthcare/StartPaths';
import HomeFaq from '../../../../components/home/HomeFaq';
import { CASES } from '../../../../data/case-stories';

export const metadata: Metadata = {
  title: 'Healthcare AI Agents Built for Human Oversight | Scout',
  description: 'Explore Scout healthcare AI agents for SOAP note drafting, clinical data queries, wound documentation, and denial management—with human oversight.',
  keywords: 'healthcare AI agents, AI medical scribe, clinical data AI, wound assessment AI, denial management AI',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Solutions/healthcare-ai-agent.html' },
  openGraph: {
    title: 'Healthcare AI Agents | Scout',
    description: 'Explore Scout healthcare AI agents for SOAP note drafting, clinical data queries, wound documentation, and denial management—with human oversight.',
    url: 'https://www.scoutagentics.com/Solutions/healthcare-ai-agent.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/healthcare-ai-agent.png',
      secureUrl: 'https://www.scoutagentics.com/Images/healthcare-ai-agent.png',
      width: 990,
      height: 520,
      type: 'image/png',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Healthcare AI Agents | Scout',
    description: 'Explore Scout healthcare AI agents for SOAP note drafting, clinical data queries, wound documentation, and denial management—with human oversight.',
    images: 'https://www.scoutagentics.com/Images/healthcare-ai-agent.png',
  },
  other: { title: 'Healthcare AI Agents Built for Human Oversight | Scout' },
};

/** Names above the agent cards, in the order of the cards. */
const AGENTS = [
  { id: 'aiscriber', name: 'AIScriber', color: '#a5b4fc' },
  { id: 'aria', name: 'Aria', color: '#38d5f5' },
  { id: 'wound-assessment', name: 'Wound Assessment Assistant', color: '#5eead4' },
  { id: 'denial-management', name: 'Denial Management Agent', color: '#fbbf24' },
];

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href="/Images/portalbg.webp" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      <link rel="stylesheet" href="/site/css/case-study-footer.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="/site/css/solutioncss/healthcare-ai-agent.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Organization\",\n  \"name\": \"Scout\",\n  \"url\": \"https://www.scoutagentics.com/\",\n  \"logo\": \"https://www.scoutagentics.com/Images/Scout.webp\",\n  \"contactPoint\": {\n    \"@type\": \"ContactPoint\",\n    \"telephone\": \"770-614-8246 ext.1\",\n    \"contactType\": \"customer support\",\n    \"areaServed\": \"US\",\n    \"availableLanguage\": [\"English\"]\n  },\n  \"sameAs\": [\n    \"https://www.facebook.com/people/Scoutitai/61563679722770/\",\n    \"https://x.com/ScoutITAi_ANI\",\n    \"https://www.youtube.com/@ScoutAgentics\",\n    \"https://www.linkedin.com/company/99357118\"\n  ]\n}\n" }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-healthcare-ai-agent">
      <div className="hc-page-bg">
        <section className="hc-hero" id="main-content">
          <div className="container">
            <div className="hcf-layout">
              <div className="hc-hero-copy">
                <div className="hc-hero-badge">
                  <span className="hc-badge-dot" aria-hidden="true"></span>
                  <h1 className="hc-badge-text">
                    Healthcare AI Agents
                  </h1>
                </div>
                <h2 className="hc-hero-headline">
                  {"Healthcare AI Agents "}
                  <span className="hc-hero-accent">
                    Built for Human Oversight
                  </span>
                </h2>
                <h3 className="hc-hero-subheading">
                  Support clinical and revenue workflows with governed AI
                </h3>
                <p className="hc-hero-description">
                  {"Healthcare teams need more time for patient care, clearer access to clinical data, and more structured administrative work. Scout's suite covers four workflows, and each agent produces a first pass while "}
                  <strong>
                    clinicians and billing staff make final decisions.
                  </strong>
                </p>
                <div className="hc-hero-buttons">
                  <BookDemoButton type="button" className="btn hc-btn-primary" title="Book a 30-min Call">
                    {"Schedule a Healthcare AI Demo "}
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </BookDemoButton>
                  {" "}
                  <a href="#healthcare-agents" className="btn hc-btn-secondary" title="Explore the four healthcare agents">
                    Explore the Four Agents
                  </a>
                </div>
                <ul className="hc-hero-trust" aria-label="Key safeguards">
                  <li>
                    <Icon name="check" />
                    Drafts, not decisions
                  </li>
                  <li>
                    <Icon name="shield" />
                    HIPAA-aware deployment
                  </li>
                  <li>
                    <Icon name="eye" />
                    Reviewable output
                  </li>
                </ul>
              </div>
              <DraftFlow />
            </div>
          </div>
        </section>
        <section className="hc-agents" id="healthcare-agents" aria-labelledby="hc-agents-heading">
          <div className="container">
            <div className="hc-agents-head">
              <span className="hc-agents-eyebrow">
                The Suite
              </span>
              <h2 className="hc-agents-heading" id="hc-agents-heading">
                {"Four purpose-built "}
                <span className="hc-hero-accent">
                  AI agents
                </span>
                {" for healthcare teams"}
              </h2>
            </div>
            <AgentTabs agents={AGENTS}>
              <article className="hc-agent-card hc-agent--indigo" id="aiscriber">
                <div className="row g-4 g-lg-5">
                  <div className="col-lg-6 col-12">
                    <span className="hc-agent-icon" aria-hidden="true">
                      <i className="fa-regular fa-file-lines"></i>
                    </span>
                    <p className="hc-agent-eyebrow">
                      AI clinical documentation from encounter transcripts
                    </p>
                    <h3 className="hc-agent-name">
                      AIScriber
                    </h3>
                    <p className="hc-agent-lead">
                      Turns encounter transcripts into draft SOAP notes for clinician review.
                    </p>
                    <div className="hc-agent-io">
                      <div className="hc-io-box">
                        <h4 className="hc-io-label">
                        Inputs
                        </h4>
                        <p>
                        Supplied encounter transcripts, including those from Amazon Transcribe Medical.
                        </p>
                      </div>
                      <div className="hc-io-box">
                        <h4 className="hc-io-label">
                        Outputs
                        </h4>
                        <p>
                        Draft notes in Subjective, Objective, Assessment, and Plan sections, with Quality Notes and suggested ICD-10 codes.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-12">
                    <h4 className="hc-agent-label">
                      Capabilities
                    </h4>
                    <ul className="hc-agent-caps">
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Separates patient-reported information from provider observations.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Captures stated medication changes.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Flags missing or contradictory details.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Identifies documentation gaps and uncertain transcript segments.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Produces structured output for integration planning.
                      </li>
                    </ul>
                    <div className="hc-guardrails">
                      <h4 className="hc-guardrails-title">
                        <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
                        Guardrails
                      </h4>
                      <ul className="hc-guardrails-list">
                        <li>
                        Suggested ICD-10 codes rely only on explicitly documented diagnoses and need professional review.
                        </li>
                        <li>
                        Does not guess unnamed drugs or assign vague “unspecified” codes when laterality or severity is missing.
                        </li>
                        <li>
                        Clinicians verify and sign the final note.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
              <article className="hc-agent-card hc-agent--cyan" id="aria">
                <div className="row g-4 g-lg-5">
                  <div className="col-lg-6 col-12">
                    <span className="hc-agent-icon" aria-hidden="true">
                      <i className="fas fa-database"></i>
                    </span>
                    <p className="hc-agent-eyebrow">
                      Ask clinical data questions in plain English
                    </p>
                    <h3 className="hc-agent-name">
                      Aria
                    </h3>
                    <p className="hc-agent-lead">
                      Lets authorized teams find answers in connected clinical databases.
                    </p>
                    <div className="hc-agent-io">
                      <div className="hc-io-box">
                        <h4 className="hc-io-label">
                        Inputs
                        </h4>
                        <p>
                        Plain-English questions and connected data sources.
                        </p>
                      </div>
                      <div className="hc-io-box">
                        <h4 className="hc-io-label">
                        Outputs
                        </h4>
                        <p>
                        Answers with supporting tables and source references.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-12">
                    <h4 className="hc-agent-label">
                      Capabilities
                    </h4>
                    <ul className="hc-agent-caps">
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Retrieves information from connected sources.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Explores population counts, trends, and summaries.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Shows reporting periods and data sources.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Identifies missing or incomplete records.
                      </li>
                    </ul>
                    <div className="hc-guardrails">
                      <h4 className="hc-guardrails-title">
                        <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
                        Guardrails
                      </h4>
                      <ul className="hc-guardrails-list">
                        <li>
                        Uses read-only queries and never modifies patient records.
                        </li>
                        <li>
                        Does not recommend diagnoses or treatments.
                        </li>
                        <li>
                        Treats “no records found” as absence of data, not as evidence of health.
                        </li>
                        <li>
                        Database compatibility is confirmed during solution planning.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
              <article className="hc-agent-card hc-agent--teal" id="wound-assessment">
                <div className="row g-4 g-lg-5">
                  <div className="col-lg-6 col-12">
                    <span className="hc-agent-icon" aria-hidden="true">
                      <i className="fas fa-camera"></i>
                    </span>
                    <p className="hc-agent-eyebrow">
                      Structured wound documentation support
                    </p>
                    <h3 className="hc-agent-name">
                      Wound Assessment Assistant
                    </h3>
                    <p className="hc-agent-lead">
                      Creates consistent wound documentation across clinicians and care settings.
                    </p>
                    <div className="hc-agent-io">
                      <div className="hc-io-box">
                        <h4 className="hc-io-label">
                        Inputs
                        </h4>
                        <p>
                        Wound images and/or clinician observations.
                        </p>
                      </div>
                      <div className="hc-io-box">
                        <h4 className="hc-io-label">
                        Outputs
                        </h4>
                        <p>
                        Structured draft for qualified review: wound type, approximate size, possible infection signs, healing stage, and evaluation frameworks (Wagner, Braden risk context, COLOR).
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-12">
                    <h4 className="hc-agent-label">
                      Capabilities
                    </h4>
                    <ul className="hc-agent-caps">
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Organizes observations on tissue, edges, surrounding skin, and exudate.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Highlights uncertainty and documentation gaps.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Flags warning signs that may need prompt in-person attention.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Supports telehealth, home health, post-acute, and wound care teams.
                      </li>
                    </ul>
                    <div className="hc-guardrails">
                      <h4 className="hc-guardrails-title">
                        <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
                        Guardrails
                      </h4>
                      <ul className="hc-guardrails-list">
                        <li>
                        Offers documentation and education only, not a definitive diagnosis or treatment plan.
                        </li>
                        <li>
                        Photographs alone do not establish precise measurements.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
              <article className="hc-agent-card hc-agent--amber" id="denial-management">
                <div className="row g-4 g-lg-5">
                  <div className="col-lg-6 col-12">
                    <span className="hc-agent-icon" aria-hidden="true">
                      <i className="fas fa-chart-simple"></i>
                    </span>
                    <p className="hc-agent-eyebrow">
                      AI support for denied-claim review
                    </p>
                    <h3 className="hc-agent-name">
                      Denial Management Agent
                    </h3>
                    <p className="hc-agent-lead">
                      Gives revenue cycle teams a structured starting point for denied claims.
                    </p>
                    <div className="hc-agent-io">
                      <div className="hc-io-box">
                        <h4 className="hc-io-label">
                        Inputs
                        </h4>
                        <p>
                        Exported claims data and remittance information, including CARC/RARC codes.
                        </p>
                      </div>
                      <div className="hc-io-box">
                        <h4 className="hc-io-label">
                        Outputs
                        </h4>
                        <p>
                        Suggested next steps (resubmission, appeal, write-off, or additional information review), proposed corrections, and deadline risk notes.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-12">
                    <h4 className="hc-agent-label">
                      Capabilities
                    </h4>
                    <ul className="hc-agent-caps">
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Identifies missing data and proposed corrections.
                      </li>
                      <li>
                        <span className="hc-check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                        </span>
                        Prioritizes claims by billed amount and estimated deadline risk.
                      </li>
                    </ul>
                    <div className="hc-guardrails">
                      <h4 className="hc-guardrails-title">
                        <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
                        Guardrails
                      </h4>
                      <ul className="hc-guardrails-list">
                        <li>
                        Sends low-confidence claims (below 0.70), large-dollar claims, and all appeals or write-offs to human review.
                        </li>
                        <li>
                        Billing staff verify payer deadlines and eligibility.
                        </li>
                        <li>
                        Identified amounts are not guaranteed recoveries.
                        </li>
                        <li>
                        Does not submit claims or appeals.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </AgentTabs>
          </div>
        </section>
        <section className="hc-flow" id="healthcare-workflow" aria-labelledby="hc-flow-heading">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 col-12 hc-flow-copy">
                <span className="hc-flow-eyebrow">
                  Governance
                </span>
                <h2 className="hc-flow-heading" id="hc-flow-heading">
                  {"Healthcare AI governance that "}
                  <span className="hc-hero-accent">
                    makes review part of the workflow
                  </span>
                </h2>
                <p>
                  Reliable healthcare AI needs visibility into how outputs are produced and where human judgment applies.
                </p>
                <p>
                  The suite works from supplied or connected information, flags missing details, and keeps outputs as drafts, summaries, or recommendations.
                </p>
                <p>
                  {"Scout's governance relies on "}
                  <strong>
                    The Critic
                  </strong>
                  {" and "}
                  <strong>
                    AI²
                  </strong>
                  {" to set verifiable commitments for agent behavior and maintain human oversight."}
                </p>
              </div>
              <div className="col-lg-6 col-12 hc-flow-visual">
                <ReviewSteps />
              </div>
            </div>
          </div>
        </section>
        <section className="hc-assess" id="healthcare-assess" aria-labelledby="hc-assess-heading">
          <AssessLines />
          <div className="container">
            <div className="hc-assess-card">
              <span className="hc-assess-eyebrow">
                Assess before you adopt
              </span>
              <h2 className="hc-assess-heading" id="hc-assess-heading">
                {"Can you evaluate "}
                <span className="hc-hero-accent">
                  output integrity
                </span>
                , not just agent availability?
              </h2>
              <p className="hc-assess-desc">
                Scout recommends exploring governance and output assessment during a demonstration.
              </p>
              <BookDemoButton type="button" className="hc-assess-link" title="Book a 30-min Call">
                {"See it in a demo "}
                <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </BookDemoButton>
            </div>
          </div>
        </section>
        <section className="hc-secapp" id="securityapp" aria-label="AWS alignment and privacy and security">
          <div className="container">
            <div className="row g-4 g-lg-5">
              <div className="col-lg-6 col-12">
                <article className="hc-secapp-card hc-secapp--cyan">
                  <CloudArt />
                  <div>
                    <p className="hc-secapp-eyebrow">
                      AWS
                    </p>
                    <h2 className="hc-secapp-heading">
                      {"Align healthcare AI with your "}
                      <span className="hc-hero-accent">
                        AWS environment
                      </span>
                    </h2>
                    <p>
                      Scout offers AIScriber built around Amazon Bedrock for AWS-based organizations.
                    </p>
                    <p>
                      Customers start with a defined workflow and confirm data connections, access requirements, and deployment architecture.
                    </p>
                    <p>
                      AIScriber can work from transcripts produced by AWS Transcribe Medical.
                    </p>
                  </div>
                </article>
              </div>
              <div className="col-lg-6 col-12">
                <article className="hc-secapp-card hc-secapp--teal">
                  <LockArt />
                  <div>
                    <p className="hc-secapp-eyebrow">
                      Privacy and security
                    </p>
                    <h2 className="hc-secapp-heading">
                      {"Plan for privacy, "}
                      <span className="hc-hero-accent">
                        security, and compliance
                      </span>
                    </h2>
                    <p>
                      Deployment requires attention to protected health information, access controls, data retention, and review responsibilities.
                    </p>
                    <p>
                      {"Scout's security team helps evaluate controls, HIPAA requirements, hosting, and business associate agreement needs."}
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section className="hc-start" id="get-started" aria-labelledby="hc-start-heading">
          <div className="container">
            <div className="hc-agents-head">
              <span className="hc-agents-eyebrow hc-start-label">
                Get started
              </span>
              <h2 className="hc-agents-heading" id="hc-start-heading">
                {"Start with the workflow "}
                <span className="hc-hero-accent">
                  that matters most
                </span>
              </h2>
            </div>
            <StartPaths />
          </div>
        </section>
        <HomeFaq />
        <BlogCards
          title={<>Latest insights on <span>governed AI workforces</span></>}
          lead="Explore expert perspectives on coordinating, governing, and scaling AI agents in the enterprise."
          slugs={['promise-theory-benefits-for-a-reliable-agentic-workforce', 'how-to-combine-promise-theory-with-swarm-intelligence-agents', 'ai-agent-governance-enterprise-framework']}
        />
        <LiveProof
          title={<>Proof that <span>Scout</span> delivers</>}
          lead="See how teams get complete visibility and control over their AI workforce and IT operations using Scout."
          stories={[CASES.fortune200, CASES.logistics, CASES.retailer]}
        />
        <section className="hc-cta" id="healthcare-demo" aria-labelledby="hc-cta-heading">
          <div className="container">
            <div className="hc-cta-card">
              <h2 className="hc-cta-heading" id="hc-cta-heading">
                {"Explore a healthcare AI workflow "}
                <span className="hc-hero-accent">
                  with Scout
                </span>
              </h2>
              <p className="hc-cta-text">
                See how purpose-built agents can support clinical or revenue cycle teams while keeping professional judgment central.
              </p>
              <BookDemoButton type="button" className="btn hc-btn-primary" title="Book a 30-min Call">
                {"Schedule a Healthcare AI Demo "}
                <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </BookDemoButton>
            </div>
          </div>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n    {\n      \"@context\": \"https://schema.org\",\n      \"@type\": \"FAQPage\",\n      \"mainEntity\": [{\n        \"@type\": \"Question\",\n        \"name\": \"What is Scout?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout is a governed agentic platform that helps organizations monitor IT environments, manage AI agents, improve operational reliability, and accelerate their transition to an agentic enterprise.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"What are AI agents in Scout?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout uses specialized AI agents to analyze data, identify issues, provide insights, and support automated workflows across different areas of IT and business operations.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"How does Scout help organizations adopt AI agents?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout helps organizations assess their readiness, identify high-value AI opportunities, build and deploy AI agents, and manage them across the enterprise.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"What is the Reliability Intelligence Index (RI²)?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"RI² is Scout's reliability metric that combines infrastructure and operational data into a unified score, helping teams understand system reliability and identify potential issues.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"What is Mission Control in Scout?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Mission Control provides a centralized environment for using and monitoring AI agents across teams, departments, and business functions.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"How does Scout support AI governance?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout provides governance capabilities, AI controls, oversight, and accountability mechanisms to help organizations operate AI agents in a controlled and responsible way.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"Can Scout integrate with existing IT monitoring tools?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Yes. Scout can work with existing monitoring and observability tools, allowing organizations to use their current infrastructure while adding AI-powered intelligence and automation.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"What is the Agentic Transformation Platform?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout's Agentic Transformation Platform provides ready-made AI agents and pre-built enterprise workflows for common IT operations. Users can select a pre-made agent or workflow, provide the required input or evidence, and run the analysis to review the results.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"How can I get started with Scout?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"You can book a demo with Scout. Our team will reach out, provide a walkthrough, and guide you through the purchase and setup process\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"Is Scout compliant with industry security and data standards?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Yes. Scout is SOC 2 Type II certified, HIPAA compliant for healthcare-ready deployments, and recognized as an AWS Qualified Software Partner, reflecting its commitment to enterprise-grade security and compliance.\"\n        }\n      }]\n    }\n    " }} />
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
