// Generated from the live site by scripts/migrate; safe to edit by hand.
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import LegacyRuntime from '../../../../components/runtime/LegacyRuntime';
import SiteFooter from '../../../../components/site/SiteFooter';

const scripts = [
  {
    "src": "https://www.googletagmanager.com/gtag/js?id=G-H7C27QBC71"
  },
  {
    "src": "/legacy/e973640b55.js"
  },
  {
    "src": "/legacy/adf4aef123.js"
  },
  {
    "src": "https://cdnjs.cloudflare.com/ajax/libs/popper.js/2.11.3/umd/popper.min.js"
  },
  {
    "src": "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
  },
  {
    "src": "/JS/offcanvas.js"
  },
  {
    "src": "//js.hsforms.net/forms/embed/v2.js"
  }
];

export default function Page() {
  return (
    <>
      <meta name="robots" content="index, follow" />
      <meta name="keywords" content="agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      <link rel="canonical" href="https://www.scoutagentics.com/EliminatingNOCCaseStudy.html" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" sizes="96x96" href="/Images/favicon-96x96.png" />
      <link rel="icon" type="image/svg+xml" href="/Images/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/Images/logoforios.png" />
      <title>
        Eliminating NOC Noise at a Tier-1 Telco | Scout
      </title>
      <meta name="description" content="How a Tier-1 telco used AIOps for Splunk and Observability AI to reduce alert fatigue, false positives, and MTTR with Scout's intelligent monitoring." />
      <meta property="og:title" content="Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk" />
      <meta property="og:description" content="How a Tier-1 telco used AIOps for Splunk and Observability AI to reduce alert fatigue, false positives and MTTR with RI² score, Six Sigma, KAMA and Monte Carlo forecasting." />
      <meta name="twitter:title" content="Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk" />
      <meta name="twitter:description" content="How a Tier-1 telco used AIOps for Splunk and Observability AI to reduce alert fatigue, false positives and MTTR with RI² score, Six Sigma, KAMA and Monte Carlo forecasting." />
      <meta property="og:url" content="https://www.scoutagentics.com/EliminatingNOCCaseStudy.html" />
      <meta property="og:type" content="website" />
      <meta name="author" content="Scout" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta property="og:image" content="https://www.scoutagentics.com/Images/case-studies/Case-study-7-meta.jpg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="800" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta name="twitter:image" content="https://www.scoutagentics.com/Images/case-studies/Case-study-7-meta.jpg" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        { \"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.scoutagentics.com/\" },\n        { \"@type\": \"ListItem\", \"position\": 2, \"name\": \"Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk\" }\n      ]\n    },\n    {\n      \"@type\": \"Article\",\n      \"mainEntityOfPage\": {\n        \"@type\": \"WebPage\",\n        \"@id\": \"https://www.scoutagentics.com/EliminatingNOCCaseStudy.html\"\n      },\n      \"headline\": \"Eliminating NOC Noise at a Tier-1 Telco | Scout\",\n      \"description\": \"How a Tier-1 telco used AIOps for Splunk and Observability AI to reduce alert fatigue, false positives, and MTTR with Scout's intelligent monitoring.\",\n      \"image\": {\n        \"@type\": \"ImageObject\",\n        \"url\": \"https://www.scoutagentics.com/Images/case-studies/Case-study-7-meta.jpg\",\n        \"width\": 1200,\n        \"height\": 800\n      },\n      \"author\": {\n        \"@id\": \"https://www.scoutagentics.com/#organization\",\n        \"@type\": \"Organization\",\n        \"name\": \"Scout\",\n        \"url\": \"https://www.scoutagentics.com/\"\n      },\n      \"publisher\": {\n        \"@id\": \"https://www.scoutagentics.com/#organization\",\n        \"@type\": \"Organization\",\n        \"name\": \"Scout\",\n        \"logo\": {\n          \"@type\": \"ImageObject\",\n          \"url\": \"https://www.scoutagentics.com/Images/Scout.webp\"\n        }\n      },\n      \"datePublished\": \"2025-12-03\",\n      \"dateModified\": \"2026-09-23\"\n    }\n  ]\n}\n" }} />
      {" "}
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-article" id="pg-EliminatingNOCCaseStudy">
      {" "}
      {" "}
      {" "}
      {" "}
      <div className="cs-page-bg">
        {" "}
        <section className="cs-hero-zone">
          {" "}
          <div className="container">
            {" "}
            <nav aria-label="breadcrumb">
              {" "}
              <ol className="breadcrumb">
                {" "}
                <li className="breadcrumb-item">
                  <a href="/">
                    <i className="fa-solid fa-house"></i>
                    {" Home"}
                  </a>
                </li>
                {" "}
                <li className="breadcrumb-item active" aria-current="page">
                  {" Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk "}
                </li>
                {" "}
              </ol>
              {" "}
            </nav>
            {" "}
            <div className="cs-hero-head">
              {" "}
              <h1 className="cs-title">
                Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk
              </h1>
              {" "}
              <p className="cs-subtitle">
                Tier-1 Telco reduces NOC noise with Scout for reliability
              </p>
              {" "}
              <span className="case-study-published-date">
                Dec 3, 2025
              </span>
              {" "}
              <a href="#" className="cs-tour-btn" title="Schedule a Demo" data-lx-onclick="openGCalPopup();return false;">
                {" Take a Product Tour "}
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="Dashboard-overview-section">
          {" "}
          <div className="container">
            {" "}
            <div className="dashboard-title pt-3 cs-shortdesc cs-short">
              {" "}
              <div className="row align-items-center g-4">
                {" "}
                <div className="col-lg-6">
                  {" "}
                  <h2>
                    Short Description
                  </h2>
                  {" "}
                  <p>
                    {" A Tier-1 telco used Scout’s Event Intelligence Service (EIS) with Splunk to turn millions of raw events into event intelligence for operations, reducing NOC noise, false positives and double-digit MTTR all through the Reliability Intelligence Index (RI²); using the RI² framework, Six Sigma correlation and agent AI for next-best actions the telco accelerated incident handling and aligned IT and executive stakeholders on reliability. "}
                  </p>
                  {" "}
                </div>
                {" "}
                <div className="col-lg-6">
                  {" "}
                  <img src="/Images/case-studies/Case-study-7-meta.jpg" alt="Scout EIS with Splunk reducing alerts, false positives, and MTTR" className="sd-img" />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="dashboard-title">
              {" "}
              <h2>
                Problem Statement
              </h2>
              {" "}
              <ul>
                {" "}
                <li>
                  Chronic alert fatigue from multiple tools (RAN, transport, 5G core, SD-WAN, cloud) feeding Splunk; duplicate notables and flapping events hiding real issues.
                </li>
                {" "}
                <li>
                  War-room delays and inconsistent triage increasing MTTR and SLA risk; executives had no single view of reliability.
                </li>
                {" "}
                <li>
                  Need to reduce false positives in NOC, standardize reliability reporting and automate next-best actions without adding another dashboard.
                </li>
                {" "}
              </ul>
              {" "}
            </div>
            {" "}
            <div className="dashboard-title">
              {" "}
              <h2>
                Solution architecture
              </h2>
              {" "}
              <span>
                <b>
                  {"Ingest & Context"}
                </b>
              </span>
              {" "}
              <ul>
                {" "}
                <li>
                  {"Logs/metrics/traps into Splunk; topology/CMDB and SLAs enrich context. "}
                </li>
                {" "}
                <li>
                  Scout Splunk integration via HEC/REST searches; outputs reliability-centric insights back into Splunk notables and dashboards.
                </li>
                {" "}
              </ul>
              {" "}
              {" "}
              <span>
                <b>
                  {"Analytics & Automation"}
                </b>
              </span>
              {" "}
              <ul>
                {" "}
                <li>
                  <b>
                    RI² score:
                  </b>
                  {" 13-bucket model normalizes dissimilar metrics into one reliability language across services and regions."}
                </li>
                {" "}
                <li>
                  <b>
                    Blender Six Sigma analysis for alerts/noise:
                  </b>
                  {" Agentic AI for operations (agentic workforce): Orchestrator + sub-agents propose fixes, escalate with evidence, and trigger ServiceNow/Jira incident automation and ChatOps updates.Real-time correlation, deduplication, and alert suppression to quiet storms."}
                </li>
                {" "}
                <li>
                  <b>
                    Trender KAMA monitoring (adaptive moving average):
                  </b>
                  {" Detects slow degradations vs. a 100-day baseline to catch issues thresholds miss."}
                </li>
                {" "}
                <li>
                  <b>
                    Predictor Monte Carlo forecasting (reliability):
                  </b>
                  {" Up to 100k simulations estimate RI² impact of changes (capacity, firmware, routing)."}
                </li>
                {" "}
                <li>
                  <b>
                    Agentic AI for operations (agentic workforce):
                  </b>
                  {" Orchestrator + sub-agents propose fixes, escalate with evidence, and trigger ServiceNow/Jira incident automation and ChatOps updates."}
                </li>
                {" "}
              </ul>
              {" "}
            </div>
            {" "}
            <div className="dashboard-title">
              {" "}
              <h2>
                {"Results & Outcomes"}
              </h2>
              {" "}
              <ul>
                {" "}
                <li>
                  <b>
                    NOC noise reduction:
                  </b>
                  {" 40-60% fewer actionable notables after correlation, Splunk deduplication and suppression."}
                </li>
                {" "}
                <li>
                  <b>
                    MTTR reduction:
                  </b>
                  {" 25-40% faster resolution via auto-triage, playbook suggestions and richer context cards."}
                </li>
                {" "}
                <li>
                  <b>
                    False positives:
                  </b>
                  {" 30-50% lower through Six Sigma validation + KAMA trend confirmation."}
                </li>
                {" "}
                <li>
                  <b>
                    Executive alignment:
                  </b>
                  {" RI²-based reliability reviews replace tool-specific jargon; clearer prioritization of investments."}
                </li>
                {" "}
              </ul>
              {" "}
            </div>
            {" "}
            <div className="dashboard-title">
              {" "}
              <h2>
                TCO considerations
              </h2>
              {" "}
              <p>
                {" TCO considerations Costs: Scout subscription, one-time connector setup, optional runbook automation effort (SaaS footprint minimizes infra spend). Offsets/Savings: Fewer Sev-1/Sev-2 escalations, shorter war rooms, reduced Splunk processing from deduped events, lower SLA penalties/churn risk, quicker analyst ramp. ROI accelerators: Start with one critical journey (e.g. 5G core data path), baseline noise/MTTR, then expand; use Monte Carlo forecasting to prioritize highest reliability ROI changes. "}
              </p>
              {" "}
            </div>
            {" "}
            <div className="dashboard-title">
              {" "}
              <h2>
                Lessons Learned
              </h2>
              {" "}
              <p>
                {" Standardize early around the RI² score, enrich with accurate topology/CMDB and pilot in one domain to tune correlation, dedup and suppression. Pair KAMA trends with thresholds and Six Sigma to curb false positives, keep a human-in-the-loop before selective auto-remediation and feed ITSM/ChatOps outcomes back to improve recommendations. Use RI² scorecards to keep executives aligned on business impact and investment priorities. "}
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        {" "}
        {" "}
        {" "}
      </div>
      {" "}
      {" "}
      </main>
      <SiteFooter />
      {" "}
      {" "}
      <div className="sticky-contact-button">
        {" "}
        <button className="sticky-button" data-lx-onclick="openGCalPopup();return false;">
          Book a Demo
        </button>
        {" "}
      </div>
      {" "}
      {" "}
      <div id="gotoTop" className="show" style={{"display":"block"}}>
        <i className="fa-solid fa-arrow-up"></i>
      </div>
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      <noscript dangerouslySetInnerHTML={{ __html: "<iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-NVPV983V\"\n    height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe>" }} />
      {" "}
      {" "}
      <ContactModal logo="/Images/ScoutIT-AI-Main-Logo.svg" badgeAlt="gdpr logo" />
      {" "}
      <RevealOnScroll auto />
      <LegacyRuntime scripts={scripts} />
    </>
  );
}
