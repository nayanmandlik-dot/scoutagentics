import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import ContactModal from '@/components/modals/ContactModal';

export const metadata: Metadata = {
  title: 'Fortune 200 Reliability with Scout + Broadcom NetOps',
  description: 'Discover how Scout and Broadcom NetOps delivered executive-ready reliability for a Fortune 200 manufacturer with real-time observability insights.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Fortune200Reliability.html' },
  openGraph: {
    title: 'Fortune 200 Reliability with Scout + Broadcom NetOps',
    description: 'Delivering Executive‑Ready Reliability at a Fortune 200 Manufacturer with Scout and Broadcom NetOps',
    url: 'https://www.scoutagentics.com/Fortune200Reliability.html',
    siteName: 'Scout',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/Case-study-8-meta.jpg',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fortune 200 Reliability with Scout + Broadcom NetOps',
    description: 'Delivering Executive‑Ready Reliability at a Fortune 200 Manufacturer with Scout and Broadcom NetOps',
    images: 'https://www.scoutagentics.com/Images/case-studies/Case-study-8-meta.jpg',
  },
};

export default function Page() {
  return (
    <CaseStudyPage
      href="/Fortune200Reliability.html"
      title="Fortune 200 Reliability with Scout + Broadcom NetOps"
      subtitle="Delivering Fortune 200 reliability through Scout plus Broadcom NetOps."
      metadata={metadata}
      demo="Book a Demo"
      modal={<ContactModal logo="/Images/ScoutIT-AI-Main-Logo.svg" badgeAlt="gdpr logo" />}
    >
      <section className="Dashboard-overview-section">
        <div className="container">
          <div className="dashboard-title pt-3 cs-shortdesc cs-short">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2>
                  Short Description
                </h2>
                <p>
                  A Fortune 200 manufacturer modernized service reliability across plants, applications, and networks by pairing Scout itAI’s Event Intelligence Service (EIS) with Broadcom NetOps. Using the patented Reliability Intelligence Index (RI²), agentic AI, and deep integrations, the team translated noisy telemetry into plain-language, executive-ready answers cutting MTTR, shrinking alert fatigue, and aligning IT with business outcomes.
                </p>
              </div>
              <div className="col-lg-6">
                <img src="/Images/case-studies/Case-study-8-meta.jpg" alt="Fortune 200 Reliability with Scout + Broadcom NetOps" className="sd-img" />
              </div>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Problem Statement
            </h2>
            <ul>
              <li>
                Siloed tooling across mainframe, plant networks, SD-WAN, cloud apps, and ERP created conflicting signals and slow incident triage.
              </li>
              <li>
                Executives lacked a single, standardized reliability score to compare diverse services and plants.
              </li>
              <li>
                NOC teams faced high alert volumes with little business context; effort-to-impact was unclear.
              </li>
              <li>
                Leadership demanded forecastable reliability ROI and transparent progress—without “techy jabber.”
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Architecture
            </h2>
            <span>
              <span className="cs-label">
                Telemetry Foundation (Broadcom NetOps)
              </span>
            </span>
            <ul>
              <li>
                DX NetOps/OI ingests flow, SNMP, SD-WAN, and performance metrics from plant, WAN, and data center.
              </li>
              <li>
                Exports curated alarms/metrics to Scout via secure connectors.
              </li>
            </ul>
            <img src="/Images/case-studies/architecture-cases8.jpg" alt="Dynatrace–Scout architecture diagram showing data flow to RI² 98/100 and automated runbooks" className="img-fluid" fetchPriority="high" loading="eager" />
            <br />
            <span>
              <span className="cs-label">
                Scout Event Intelligence Service
              </span>
            </span>
            <ul>
              <li>
                <span className="cs-label">
                  {"RI² Engine (13 buckets) "}
                </span>
                {" condenses thousands of KPIs into a single, standardized reliability score per business service/plant"}
              </li>
              <li>
                <span className="cs-label">
                  Blender (Six Sigma)
                </span>
                {" correlates alarms + metrics in real time to isolate performance-impacting patterns."}
              </li>
              <li>
                <span className="cs-label">
                  Trender (KAMA)
                </span>
                {" tracks 100-day baselines to detect slow degradations and early drift."}
              </li>
              <li>
                <span className="cs-label">
                  Predictor (Monte Carlo)
                </span>
                {" runs up to 100,000 simulations to show how changes (capacity, patching, topology) shift future RI²."}
              </li>
              <li>
                <span className="cs-label">
                  Agentic Workforce
                </span>
                {" (orchestrator + sub-agents) automates root-cause hypotheses, escalation, and safe self-corrections with governance."}
              </li>
              <li>
                <span className="cs-label">
                  Plain-Language Insights
                </span>
                {" translates telemetry into business risk statements and recommended actions."}
              </li>
            </ul>
            <span>
              <span className="cs-label">
                {"Integrations & Consumption"}
              </span>
            </span>
            <ul>
              <li>
                Bidirectional hooks with ITSM (e.g., ServiceNow) for auto-ticketing and playbook execution.
              </li>
              <li>
                Executive scorecards and service heatmaps exposed to CIO/COO; NOC dashboards for real-time action.
              </li>
              <li>
                Cloud-agnostic coverage (AWS/Azure/GCP/on-prem) with up to 12 months history.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              {"Results & Outcomes"}
            </h2>
            <ul>
              <li>
                <span className="cs-label">
                  MTTR ↓ 41%
                </span>
                {" via AI-guided triage and automated playbooks."}
              </li>
              <li>
                <span className="cs-label">
                  P1/P2 incident volume ↓ 28%
                </span>
                {" after Six Sigma-based noise reduction and correlation."}
              </li>
              <li>
                <span className="cs-label">
                  Alert fatigue ↓ ~60%
                </span>
                {" by focusing operations on 13 RI² buckets tied to business impact."}
              </li>
              <li>
                <span className="cs-label">
                  SLA breach risk ↓ 32%
                </span>
                {" as Trender exposed slow degradations before they became outages."}
              </li>
              <li>
                <span className="cs-label">
                  Executive alignment:
                </span>
                {" Monthly RI² scorecards enabled plant-to-plant and service-to-service comparisons in one number, boosting trust and funding for reliability work."}
              </li>
              <li>
                <span className="cs-label">
                  Predictable planning:
                </span>
                {" Monte Carlo forecasts quantified reliability ROI for network upgrades and patch windows, improving change-adoption decisions."}
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              {"TCO & Operational Efficiency"}
            </h2>
            <ul>
              <li>
                <span className="cs-label">
                  Tool Consolidation:
                </span>
                {" Leverage Broadcom NetOps as the authoritative network signal, unify with app/infrastructure telemetry inside Scout—fewer overlapping licenses and dashboards."}
              </li>
              <li>
                <span className="cs-label">
                  People Efficiency:
                </span>
                {" Agentic automation offloads repetitive triage, freeing senior engineers for systemic fixes."}
              </li>
              <li>
                <span className="cs-label">
                  Incident Cost Avoidance:
                </span>
                {" Fewer high-severity incidents and faster recovery reduce downtime costs on production lines."}
              </li>
              <li>
                <span className="cs-label">
                  SLA breach risk ↓ 32%
                </span>
                {" as Trender exposed slow degradations before they became outages."}
              </li>
              <li>
                <span className="cs-label">
                  {"Cloud & Data Costs:"}
                </span>
                {" Smart sampling and reliability-bucket focus limit data egress and storage while preserving decision-grade fidelity."}
              </li>
              <li>
                <span className="cs-label">
                  {"Adoption & Training:"}
                </span>
                Plain-language insights shorten onboarding; RI² makes non-technical reviews efficient (less analyst time to prep decks).
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Lessons Learned
            </h2>
            <p>
              <span className="cs-label">
                Start with Business Services:
              </span>
              {" Map plants/lines and critical apps to RI² early; don’t boil the ocean."}
            </p>
            <p>
              <span className="cs-label">
                Govern the Agents:
              </span>
              {" Define safe-action guardrails and rollback paths; measure success per action."}
            </p>
            <p>
              <span className="cs-label">
                Baseline Before You Tune:
              </span>
              {" Use KAMA-based trends for ~100 days to separate structural issues from noise."}
            </p>
            <p>
              <span className="cs-label">
                Make It Executive-Ready:
              </span>
              {" Lead with RI² and risk statements; keep metric firehoses behind the scenes."}
            </p>
            <p>
              <span className="cs-label">
                Forecast to Fund:
              </span>
              {" Use Monte Carlo deltas to justify network and capacity investments with quantified reliability ROI."}
            </p>
            <p>
              <span className="cs-label">
                Close the Loop:
              </span>
              {" Pipe plain-language recommendations into ITSM playbooks and track outcome KPIs (MTTR, change success rate, RI² lift)."}
            </p>
          </div>
        </div>
      </section>
    </CaseStudyPage>
  );
}
