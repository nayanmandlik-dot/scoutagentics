import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import ContactModal from '@/components/modals/ContactModal';

export const metadata: Metadata = {
  title: 'AI Healthcare Security with Scout & Amazon Bedrock',
  description: 'Scout and Amazon Bedrock deliver AI-driven monitoring for healthcare IT, reducing alert fatigue, improving security, and ensuring HIPAA compliance.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/SecuringHealthcareCaseStudy.html' },
  openGraph: {
    title: 'AI Healthcare Security with Scout & Amazon Bedrock',
    description: 'Boost your healthcare IT security with Scout and Amazon Bedrock. See how AI-driven monitoring reduced alert fatigue, improved uptime, and ensured HIPAA and HITRUST compliance for a leading healthcare provider. Strengthen data protection with intelligent, secure automation.',
    url: 'https://www.scoutagentics.com/SecuringHealthcareCaseStudy.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/Case-study-4-meta.jpg',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Healthcare Security with Scout & Amazon Bedrock',
    description: 'Boost your healthcare IT security with Scout and Amazon Bedrock. See how AI-driven monitoring reduced alert fatigue, improved uptime, and ensured HIPAA and HITRUST compliance for a leading healthcare provider. Strengthen data protection with intelligent, secure automation.',
    images: 'https://www.scoutagentics.com/Images/case-studies/Case-study-4-meta.jpg',
  },
};

export default function Page() {
  return (
    <CaseStudyPage
      href="/SecuringHealthcareCaseStudy.html"
      title={'Healthcare Security with Scout & Amazon Bedrock'}
      subtitle="Secure healthcare data with Scout and Amazon Bedrock using AI-powered protection."
      metadata={metadata}
      demo="Book a Demo"
      modal={<ContactModal logo="/Images/ScoutIT-AI-Main-Logo.svg" badgeAlt="gdpr logo" />}
    >
      <section className="Dashboard-overview-section">
        <div className="container">
          <div className="dashboard-title pt-3 cs-shortdesc">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2>
                  Short Description
                </h2>
                <p>
                  {"A leading healthcare provider modernized its IT operations with Scout A&I Solutions’ agentic AI platform on Amazon Bedrock to combat alert fatigue, unify siloed monitoring, and meet strict compliance requirements. Because AI is part of observability from the start, our team spots problems sooner, reduces downtime, and meets healthcare security and compliance needs with clear explanations."}
                </p>
              </div>
              <div className="col-lg-6">
                <img src="/Images/case-studies/Case-study-4-meta.jpg" alt={"Healthcare Security with Scout & Amazon Bedrock"} className="sd-img" />
              </div>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Problem Statement
            </h2>
            <p>
              In healthcare, every second counts across patient records, scheduling, and connected devices. This provider was dealing with:
            </p>
            <ul>
              <li>
                Over 300+ alerts a day across legacy systems (EMRs, PACS, network edge)
              </li>
              <li>
                Siloed observability across on-prem and cloud platforms
              </li>
              <li>
                {"HIPAA & HITRUST compliance requirements that limited AI experimentation"}
              </li>
              <li>
                Low NOC productivity due to noise, triage delays, and root cause uncertainty
              </li>
            </ul>
            <p>
              Even with Broadcom DX NetOps, AppNeta, and cloud-native monitors in place, gaps in correlation, clarity, and context persisted, resulting in slower MTTR, system outages, and escalating risk.
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              Technical Architecture: Agentic AI for Healthcare on AWS
            </h2>
            <p>
              To transform operations, the organization adopted Scout as a Bedrock-native agentic layer, secured by private vector stores and orchestrated entirely on AWS.
            </p>
            <div className="table-responsive pt-2">
              <table className="table table-bordered table-striped align-middle text-left shadow-sm">
                <thead className="table-light">
                  <tr>
                    <th>
                      Layer
                    </th>
                    <th>
                      Technology Stack
                    </th>
                    <th>
                      Functionality
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Foundation Models
                    </td>
                    <td>
                      Claude 3.5 Sonnet via Amazon Bedrock
                    </td>
                    <td>
                      Dynamic prompt injection, explainable reasoning, audit-safe responses
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Observability
                    </td>
                    <td>
                      Broadcom DX NetOps, AppNeta, New Relic
                    </td>
                    <td>
                      Real-time data feeds unified through Scout’s agentic engine
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Inference Orchestration
                    </td>
                    <td>
                      AWS Lambda
                    </td>
                    <td>
                      Serverless dispatching of agentic tasks, scoring workflows, and report generation
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Time-Series Intelligence
                    </td>
                    <td>
                      Amazon Timestream
                    </td>
                    <td>
                      Tracks performance drift and incident recurrence patterns
                    </td>
                  </tr>
                  <tr>
                    <td>
                      {"Memory & State"}
                    </td>
                    <td>
                      Amazon DynamoDB
                    </td>
                    <td>
                      Stores AI² integrity scores, agent memory, and remediation trends
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Private Knowledge Stores
                    </td>
                    <td>
                      Amazon S3 + Titan embeddings
                    </td>
                    <td>
                      Secure vector retrieval of patient workflow context, runbooks, and infrastructure maps
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Security
                    </td>
                    <td>
                      VPC-isolated Bedrock with no external data calls
                    </td>
                    <td>
                      Full compliance with internal PHI/PII isolation standards
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Agents Deployed in Production
            </h2>
            <p style={{"padding":"6px"}}>
              <b>
                The Blender:
              </b>
              {" Conducts root cause analysis using Six Sigma logic across clinical, application, and network data layers"}
            </p>
            <p style={{"padding":"6px"}}>
              <b>
                The Predictor:
              </b>
              {" Flags high-risk paths based on prior RI² patterns"}
            </p>
            <p style={{"padding":"6px"}}>
              <b>
                The Critic:
              </b>
              Enforces ISO/IEC 42001 readiness with structured AI² scoring
            </p>
            <p style={{"padding":"6px"}}>
              <b>
                The Drifter:
              </b>
              {" Detects systemic performance drift across EMR, scheduling, and billing platforms"}
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              {"Results & Outcomes"}
            </h2>
            <p>
              Within 60 days of production deployment, the customer achieved the following:
            </p>
            <div className="table-responsive pb-2">
              <table className="table table-bordered table-striped align-middle  shadow-sm custom-table text-left">
                <thead className="table-light custom-thead">
                  <tr>
                    <th>
                      Outcome
                    </th>
                    <th>
                      Metric
                    </th>
                  </tr>
                </thead>
                <tbody className="custom-tbody">
                  <tr className="custom-row-one">
                    <td className="custom-cell-one">
                      Alert Fatigue Reduction
                    </td>
                    <td className="custom-cell-two">
                      ↓ 47% drop in alert volume presented to humans
                    </td>
                  </tr>
                  <tr className="custom-row-two">
                    <td className="custom-cell-one">
                      Mean Time to Resolution (MTTR)
                    </td>
                    <td className="custom-cell-two">
                      ↓ 29% improvement for Tier 1–2 incidents
                    </td>
                  </tr>
                  <tr className="custom-row-three">
                    <td className="custom-cell-one">
                      Availability Gains
                    </td>
                    <td className="custom-cell-two">
                      ↑ 0.8% across patient-facing digital services
                    </td>
                  </tr>
                  <tr className="custom-row-four">
                    <td className="custom-cell-one">
                      Drift Detection Accuracy
                    </td>
                    <td className="custom-cell-two">
                      ↑ 3x identification of latent degradation in EMR latency before SLA breach
                    </td>
                  </tr>
                  <tr className="custom-row-five">
                    <td className="custom-cell-one">
                      Compliance Readiness
                    </td>
                    <td className="custom-cell-two">
                      All agentic scoring tied to ISO/IEC 42001, HITRUST, and SOC 2 criteria
                    </td>
                  </tr>
                  <tr className="custom-row-six">
                    <td className="custom-cell-one">
                      Executive Visibility
                    </td>
                    <td className="custom-cell-two">
                      100% of major incidents accompanied by plain-English agent summaries
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              {"TCO & Operational Efficiency"}
            </h2>
            <p>
              Without adding new infrastructure, Scout’s serverless on Bedrock:
            </p>
            <ul>
              <li>
                Removed 2 AIOps tools
              </li>
              <li>
                40% less man-hours per week on triage
              </li>
              <li>
                Better handoff between clinical ops and IT engineering
              </li>
              <li>
                Easier root cause documentation for compliance audits
              </li>
            </ul>
            <p>
              The organization also consolidated costs, reduced licensing overhead and unified observability, intelligence and explainability in one platform.
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              Lessons Learned
            </h2>
            <ul>
              <li>
                <b>
                  Explainability is mandatory in healthcare:
                </b>
                {" The Critic’s AI² scoring provides structured justifications for every decision, satisfying internal auditors and compliance leaders."}
              </li>
              <li>
                <b>
                  Data privacy must be foundational, not bolted on:
                </b>
                {" Amazon Bedrock’s secure runtime and Scout’s private S3 architecture allowed full observability intelligence without exposing PHI/PII externally."}
              </li>
              <li>
                <b>
                  Metric drift is a hidden threat:
                </b>
                EMR query latency often went undetected until critical thresholds were exceeded. The Drifter surfaced these trends days before SLA breaches.
              </li>
              <li>
                <b>
                  {"Conversational AI improves cross-role alignment: "}
                </b>
                The platform’s natural-language summaries allowed clinicians, engineers, and compliance stakeholders to act faster together.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Why Amazon Bedrock?
            </h2>
            <p>
              Amazon Bedrock enabled the organization to:
            </p>
            <ul>
              <li>
                Run secure, deterministic AI with zero external model exposure
              </li>
              <li>
                Orchestrate agent workflows with full audit traceability
              </li>
              <li>
                Scale intelligence across thousands of health systems and endpoints with no infrastructure burden
              </li>
              <li>
                Align with governance best practices out-of-the-box, supporting ISO, HIPAA, and HITRUST frameworks
              </li>
            </ul>
            <p>
              With Scout, the company isn’t just monitoring networks; it’s reimagining how AI can elevate MSP performance, insight, and scale.
            </p>
          </div>
          <div className="dashboard-title pb-1">
            <h2>
              Conclusion
            </h2>
            <p>
              {"With "}
              <a href="/index.html" target="_blank" style={{"textDecoration":"none","color":"#0669ff"}}>
                Scout
              </a>
              {" running on Amazon Bedrock, the organization left reactive triage behind for proactive, agent-led observability, preserving security, clarity, and compliance. It’s a model for secure AI that improves outcomes for systems and the people they serve."}
            </p>
          </div>
        </div>
      </section>
    </CaseStudyPage>
  );
}
