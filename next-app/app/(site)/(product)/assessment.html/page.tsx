// Generated from the live site by scripts/migrate; safe to edit by hand.
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import Insights from '../../../../components/agent-studio/Insights';
import { AssessmentHero, AssessmentLogos } from '../../../../components/assessment/AssessmentHero';
import AssessmentStories from '../../../../components/assessment/AssessmentStories';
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
    "src": "//js.hsforms.net/forms/embed/v2.js"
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
  }
];

export default function Page() {
  return (
    <>
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Scout" />
      <meta name="keywords" content="agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace" />
      <title>
        Agentic Transformation Assessment | Scout
      </title>
      <meta name="description" content="Get a full enterprise assessment of how your business can evolve into an agentic future in 6 weeks. Fully Funded by AWS!" />
      <meta property="og:image" content="https://www.scoutagentics.com/Images/Ad-marketing/ScoutITAi-thumbnail.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/assessment.css" />
      <link rel="stylesheet" href="/site/css/featurescss/feature-details1.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" sizes="96x96" href="/Images/favicon-96x96.png" />
      <link rel="icon" type="image/svg+xml" href="/Images/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/Images/logoforios.png" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="canonical" href="https://www.scoutagentics.com/assessment.html" />
      {" "}
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-assessment">
      {" "}
      {" "}
      {" "}
      {" "}
      <div className="assessment-bg-wrap">
        {" "}
        {" "}
        <AssessmentHero />
        <section className="assessment-content">
          {" "}
          <div className="container">
            {" "}
            <div className="row">
              {" "}
              {" "}
              <div className="col-lg-8">
                {" "}
                {" "}
                <div className="assessment-info-card">
                  {" "}
                  <h2 className="info-card-title">
                    Transform your enterprise into an Agentic Operating Model on AWS
                  </h2>
                  {" "}
                  <p>
                    {"If you've started exploring AI but are unsure how to scale beyond chatbots into real operational transformation, Scout provides a structured path forward. Our "}
                    <strong>
                      Agentic Transformation Assessment
                    </strong>
                    {", delivered over 6 weeks, evaluates your entire enterprise across "}
                    <strong>
                      73 capability domains
                    </strong>
                    {" to determine where AI agents can be best utilized for your business. We benchmark your current state and deliver a "}
                    <strong>
                      step-by-step roadmap to an Agentic Enterprise
                    </strong>
                    {", built natively on "}
                    <strong>
                      AWS Bedrock, Lambda, S3, and modern cloud architectures
                    </strong>
                    .
                  </p>
                  {" "}
                </div>
                {" "}
                {" "}
              </div>
              <div className="col-lg-4">
                {" "}
                <div className="why-assess-card">
                  {" "}
                  <h2>
                    Why Assess?
                  </h2>
                  {" "}
                  <div className="why-assess-item">
                    {" "}
                    <div className="label">
                      Governed Agentic Platforms can deliver
                    </div>
                    {" "}
                    <div className="value">
                      3X–10X operational efficiency gains
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="why-assess-item">
                    {" "}
                    <div className="label">
                      Governed AI agents provide
                    </div>
                    {" "}
                    <div className="value">
                      Continuous optimization across systems
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="why-assess-item">
                    {" "}
                    <div className="label">
                      AWS + Bedrock enables
                    </div>
                    {" "}
                    <div className="value">
                      Secure, scalable, enterprise-grade deployment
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
          <AssessmentLogos />
        </section>
        {" "}
        {" "}
        <Insights
          title={<>Latest insights <span>from Scout</span></>}
          lead="Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies."
          slugs={['bridging-the-gap-between-it-metrics-and-business-outcomes', 'promise-theory-for-achieving-iso-42001-compliance-in-agents', 'ai-agent-governance-enterprise-framework']}
        />
        {" "}
        {" "}
        <AssessmentStories />
        {" "}
      </div>
      {" "}
      {" "}
      {" "}
      </main>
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
