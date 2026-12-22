// Generated from the live site by scripts/migrate; safe to edit by hand.
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import HubSpotForm from '../../../../components/forms/HubSpotForm';
import LegacyRuntime from '../../../../components/runtime/LegacyRuntime';
import SiteFooter from '../../../../components/site/SiteFooter';

const scripts = [
  {
    "src": "https://www.googletagmanager.com/gtag/js?id=G-H7C27QBC71"
  },
  {
    "src": "/legacy/c0fd9bb737.js"
  },
  {
    "src": "/legacy/bc19fbd024.js"
  },
  {
    "src": "/legacy/f7cfee9d2c.js"
  },
  {
    "src": "/JS/Home.js"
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
    "src": "/JS/governance-assessment.js"
  },
  {
    "src": "//js.hsforms.net/forms/embed/v2.js"
  }
];

export default function Page() {
  return (
    <>
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Scout" />
      <meta name="keywords" content="agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace" />
      <title>
        AI Agent Governance Assessment | Scout Agentics
      </title>
      <meta name="description" content="Answer 15 questions to see whether your organization is ready to govern AI agents. Get your governance readiness level in about 5 minutes." />
      <meta property="og:image" content="https://www.scoutagentics.com/Images/Ad-marketing/ScoutITAi-thumbnail.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/assessment.css" />
      <link rel="stylesheet" href="/site/css/featurescss/feature-details1.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="/site/css/governance-assessment.css" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" sizes="96x96" href="/Images/favicon-96x96.png" />
      <link rel="icon" type="image/svg+xml" href="/Images/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/Images/logoforios.png" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="canonical" href="https://www.scoutagentics.com/governance-assessment.html" />
      {" "}
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <div className="pg pg-page" id="pg-governance-assessment">
      {" "}
      {" "}
      
      {" "}
      <main id="scout-governance-assessment">
        {" "}
        {" "}
        <section id="sga-intro" className="sga-intro" aria-labelledby="sga-intro-title">
          {" "}
          <div className="sga-hero">
            {" "}
            <div className="sga-hero-copy">
              {" "}
              <p className="sga-eyebrow">
                AI Agent Governance Assessment
              </p>
              {" "}
              <h1 className="sga-title sga-title-xl" id="sga-intro-title" tabIndex={-1}>
                Is Your Organization Ready to Govern AI Agents?
              </h1>
              {" "}
              <p className="sga-lead">
                As AI agents take on more work, governing them becomes as important as building them. Answer a short set of questions about how your organization oversees its agents today, and see where you stand.
              </p>
              {" "}
              <ul className="sga-highlights" aria-label="Assessment highlights">
                {" "}
                <li>
                  <i className="fa-solid fa-list-check" aria-hidden="true"></i>
                  <span id="sga-count-label">
                    15 Questions
                  </span>
                </li>
                {" "}
                <li>
                  <i className="fa-solid fa-layer-group" aria-hidden="true"></i>
                  <span id="sga-levels-label">
                    3 Readiness Levels
                  </span>
                </li>
                {" "}
                <li>
                  <i className="fa-regular fa-clock" aria-hidden="true"></i>
                  <span>
                    About 5 Minutes
                  </span>
                </li>
                {" "}
              </ul>
              {" "}
              <div className="sga-cta-row">
                {" "}
                <button type="button" className="sga-btn sga-btn-primary sga-btn-lg" id="sga-start">
                  {"Start Assessment "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </button>
                {" "}
                <span className="sga-cta-note">
                  No sign-up needed. Results appear instantly.
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <aside className="sga-levels-panel" aria-labelledby="sga-levels-title">
              {" "}
              <h2 className="sga-panel-title" id="sga-levels-title">
                Where will you land?
              </h2>
              {" "}
              <ul className="sga-levels-list" id="sga-levels-list"></ul>
              {" "}
            </aside>
            {" "}
          </div>
          {" "}
          <div className="sga-topics">
            {" "}
            <h2 className="sga-topics-title">
              What the assessment covers
            </h2>
            {" "}
            <ul className="sga-topics-grid">
              {" "}
              <li className="sga-topic">
                <i className="fa-solid fa-eye" aria-hidden="true"></i>
                <h3>
                  Visibility
                </h3>
                <p>
                  Do you know which agents are running and what they do?
                </p>
              </li>
              {" "}
              <li className="sga-topic">
                <i className="fa-solid fa-user-shield" aria-hidden="true"></i>
                <h3>
                  {"Ownership & access"}
                </h3>
                <p>
                  Who is accountable, and what can each agent reach?
                </p>
              </li>
              {" "}
              <li className="sga-topic">
                <i className="fa-solid fa-gauge-high" aria-hidden="true"></i>
                <h3>
                  {"Monitoring & audit"}
                </h3>
                <p>
                  Can you detect drift and reconstruct past behavior?
                </p>
              </li>
              {" "}
              <li className="sga-topic">
                <i className="fa-solid fa-scale-balanced" aria-hidden="true"></i>
                <h3>
                  {"Policy & compliance"}
                </h3>
                <p>
                  Are guardrails, data rules and regulations enforced?
                </p>
              </li>
              {" "}
            </ul>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section id="sga-quiz" className="sga-card" aria-label="Assessment questions" hidden={true}>
          {" "}
          <div className="sga-quiz-top">
            {" "}
            <button type="button" className="sga-exit" id="sga-exit">
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              {" Exit assessment"}
            </button>
            {" "}
          </div>
          {" "}
          <div className="sga-progress-meta">
            {" "}
            <span id="sga-counter" aria-live="polite">
              Question 1 of 15
            </span>
            {" "}
            <span id="sga-percent">
              0% complete
            </span>
            {" "}
          </div>
          {" "}
          <div className="sga-progress-track" id="sga-progressbar" role="progressbar" aria-label="Assessment progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
            {" "}
            <div className="sga-progress-fill" id="sga-progress-fill"></div>
            {" "}
          </div>
          {" "}
          <fieldset className="sga-fieldset" aria-labelledby="sga-question">
            {" "}
            <legend className="sga-question" id="sga-question" tabIndex={-1}></legend>
            {" "}
            <div id="sga-options"></div>
            {" "}
          </fieldset>
          {" "}
          <div className="sga-nav">
            {" "}
            <button type="button" className="sga-btn sga-btn-secondary" id="sga-prev">
              Previous
            </button>
            {" "}
            <button type="button" className="sga-btn sga-btn-primary" id="sga-next" disabled={true}>
              Next
            </button>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section id="sga-result" className="sga-card sga-card-wide" aria-labelledby="sga-result-heading" hidden={true}>
          {" "}
          <div className="sga-quiz-top">
            {" "}
            <button type="button" className="sga-exit" id="sga-back-overview">
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              {" Back to overview"}
            </button>
            {" "}
          </div>
          {" "}
          <div className="sga-result-grid">
            {" "}
            <div className="sga-result-main">
              {" "}
              <h2 className="sga-title" id="sga-result-heading" tabIndex={-1}>
                Your Governance Readiness
              </h2>
              {" "}
              <div className="sga-result-box" id="sga-result-box">
                {" "}
                <p className="sga-result-label">
                  <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                  {" Your result"}
                </p>
                {" "}
                <p className="sga-result-level" id="sga-result-level"></p>
                {" "}
              </div>
              {" "}
              <p className="sga-result-text" id="sga-result-text"></p>
              {" "}
              <div className="sga-actions">
                {" "}
                <a className="sga-btn sga-btn-primary" id="sga-mission-control" href="/Solutions/missioncontrol.html">
                  Explore Scout Mission Control
                </a>
                {" "}
                <a className="sga-btn sga-btn-secondary" id="sga-demo" href="/contact-us.html">
                  Book a Demo
                </a>
                {" "}
                <button type="button" className="sga-btn sga-btn-secondary" id="sga-retake">
                  Retake Assessment
                </button>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="sga-result-side">
              {" "}
              <h3 className="sga-dimensions-title" id="sga-dimensions-title">
                Your result by dimension
              </h3>
              {" "}
              <ul className="sga-dimensions" id="sga-dimensions" aria-labelledby="sga-dimensions-title"></ul>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <dialog className="sga-dialog" id="sga-exit-dialog" aria-labelledby="sga-exit-title" aria-describedby="sga-exit-desc">
          {" "}
          <h2 className="sga-dialog-title" id="sga-exit-title">
            Exit the assessment?
          </h2>
          {" "}
          <p className="sga-dialog-text" id="sga-exit-desc">
            {"Your answers so far will be cleared and you'll return to the overview."}
          </p>
          {" "}
          <div className="sga-dialog-actions">
            {" "}
            <button type="button" className="sga-btn sga-btn-secondary" id="sga-exit-yes">
              Yes, exit
            </button>
            {" "}
            <button type="button" className="sga-btn sga-btn-primary" id="sga-exit-no">
              Continue assessment
            </button>
            {" "}
          </div>
          {" "}
        </dialog>
        {" "}
      </main>
      {" "}
      {" "}
      </div>
      <SiteFooter />
      {" "}
      {" "}
      <div className="sticky-contact-button">
        {" "}
        <button className="sticky-button" data-lx-onclick="openGCalPopup();return false;">
          Book a Scout Demo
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
      {" "}
      {" "}
      <noscript dangerouslySetInnerHTML={{ __html: "<iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-NVPV983V\"\n    height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe>" }} />
      {" "}
      {" "}
      <div className="modal fade" id="scrollableModal" tabIndex={-1} aria-labelledby="scrollableModalLabel" aria-hidden="true">
        {" "}
        <div className="modal-dialog modal-dialog-centered modal-lg">
          {" "}
          <div className="modal-content">
            {" "}
            <div className="technology_form">
              {" "}
              <button type="button" className="btn-close" style={{"float":"right"}} data-bs-dismiss="modal" aria-label="Close"></button>
              {" "}
              <div className="form_header text-center">
                {" "}
                <img className="img-reponsive medarchLogo img-fluid mb-3" width="200" height="70" src="/Images/Scout.webp" alt="Scout" itemProp="logo" title="Scout" />
                {" "}
                <p className="form_heading mb-3" style={{"color":"#0C6983","fontWeight":"700"}}>
                  Start your journey with Scout today!
                </p>
                {" "}
                <p className="form_para">
                  {"Have questions? Drop a note for our team and we'll get back to you as soon as possible."}
                </p>
                {" "}
              </div>
              {" "}
              {" "}
              <HubSpotForm region="na1" portalId="46858200" formId="cff9fb26-c5e0-4dc7-adb4-5802511c4d53" />
              {" "}
              <div className="box-logos mt-3">
                {" "}
                <div className="row justify-content-center align-items-center">
                  {" "}
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    {" "}
                    <img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" className="img-fluid" alt="gdpr logo" />
                    {" "}
                  </div>
                  {" "}
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    {" "}
                    <img src="/Images/Ad-marketing/capterra2.svg" className="img-fluid" alt="Capterra award badge" />
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="cta-tag mt-3">
                  {" "}
                  <p className="copyright">
                    ©2025, All Rights Reserved by Scout
                  </p>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <RevealOnScroll auto />
      <LegacyRuntime scripts={scripts} />
    </>
  );
}
