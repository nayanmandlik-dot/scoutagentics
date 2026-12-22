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
    "src": "/legacy/694423d3b9.js"
  },
  {
    "src": "/legacy/adf4aef123.js"
  },
  {
    "src": "/legacy/75c862f296.js"
  },
  {
    "src": "//js.hsforms.net/forms/embed/v2.js"
  },
  {
    "src": "/legacy/3af4d5d952.js"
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
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      <link rel="canonical" href="https://www.scoutagentics.com/contact-us.html" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/error.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" sizes="96x96" href="/Images/favicon-96x96.png" />
      <link rel="icon" type="image/svg+xml" href="/Images/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/Images/logoforios.png" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <title>
        Contact Scout | IT Monitoring Support
      </title>
      <meta name="description" content="Contact the Scout team for product inquiries, support requests, or partnership opportunities. We are ready to help with your IT monitoring needs." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"ContactPage\",\n  \"url\": \"https://www.scoutagentics.com/contact-us.html\",\n  \"name\": \"Contact Scout | Cloud Monitoring Support\",\n  \"description\": \"Contact the Scout team for product inquiries, support requests, or partnership opportunities. We are ready to help with your IT monitoring needs.\",\n  \"about\": { \"@id\": \"https://www.scoutagentics.com/#organization\" }\n}\n" }} />
      <style dangerouslySetInnerHTML={{ __html: "\n.get-in-touch-section {\n        font-family: \"DM Sans\", sans-serif;\n    padding: 0px 0px;\n    background-color: #ffffff;\n}\n\n/* ===== Dark gradient banner (matches Privacy/Terms/Legal), fades to white ===== */\n.policy-banner {\n    background:\n        linear-gradient(to bottom, rgba(255, 255, 255, 0) 38%, rgba(255, 255, 255, 0.55) 70%, rgba(255, 255, 255, 0.9) 90%, #ffffff 100%),\n        url('/Images/case-studies/case-study-bg-gradient.svg') no-repeat center top;\n    background-size: 100% 100%, cover;\n    padding: 150px 24px 70px;\n    margin-top: 0;\n    text-align: center;\n}\n\n.policy-banner-title {\n    font-family: \"DM Sans\", sans-serif;\n    font-weight: 700;\n    font-size: 50px;\n    line-height: 1.2;\n    color: #ffffff;\n    word-spacing: -2px;\n    margin: 0;\n    overflow-wrap: break-word;\n}\n\n@media (max-width: 991px) {\n    .policy-banner {\n        padding: 120px 20px 56px;\n    }\n    .policy-banner-title {\n        font-size: 38px;\n    }\n}\n\n@media (max-width: 575px) {\n    .policy-banner {\n        padding: 108px 16px 44px;\n    }\n    .policy-banner-title {\n        font-size: 26px;\n        word-spacing: 0;\n    }\n}\n\n.contact-us h2 {\n    font-size: 2rem;\n    font-weight: 600;\n}\n\n.contact-us h1 {\n    font-size: 2rem;\n    font-weight: 600;\n}\n\n.gray-color {\n    color: #29273F;\n\n}\n\n.neutral-blue {\n    color: #29273F;\n}\n\n.contact-us a:hover {\n    color: #27313F;\n}\n\n.contact-us p,\n.contact-us a {\n    font-size: 18px;\n}\n\n.social-icos img {\n    padding: 0px 5px;\n}\n\n.required {\n    color: #CE0718;\n    margin: 2px;\n}\n\n.phone-class {\n    padding-top: 25px;\n    margin-bottom: 5px;\n}\n\n.form-control {\n    color: #9AA8BC !important;\n}\n\n.form-group .form-control {\n    color: #9AA8BC !important;\n    height: 40px;\n}\n\n.form-cls label {\n    display: inline-block;\n    margin-bottom: 7px;\n    color: #27313F;\n    font-weight: 500;\n}\n\n.file-section {\n    background-color: #ECEFF4;\n    padding: 15px 8px;\n    border-radius: 7px;\n}\n\n.file-section input {\n    float: inline-end;\n}\n\n.contact-us .btn-primary {\n    background-color: #6565EE;\n    padding: 5px 45px;\n    border-radius: 10px;\n    border: 1px solid #6565EE;\n    color: #fff;\n}\n\n.contact-us .btn-primary .btn {\n    font-weight: 600;\n    color: #fff !important;\n}\n\n.contact-us .btn-primary .btn:hover {\n    background-color: #6565EE;\n    border-color: #6565EE;\n}\n\n@media (max-width: 768px) {\n    .file-section input {\n        float: none !important;\n    }\n\n    .file-section label {\n        margin-bottom: 10px;\n    }\n}\n\n.light-blue-color {\n    color: #0f708d;\n    font-weight: 500;\n}\n\n.form-cls {\n    background-color: #fff;\n    box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.2), 0 3px 10px 0 rgba(0, 0, 0, 0.19);\n    border-radius: 10px;\n}\n\n.form-cls form {\n    padding: 30px 20px;\n}\n\n.form-group input {\n    color: #9AA8BC !important;\n}\n\n.form-group {\n    margin-bottom: 15px;\n}\n\n.address-card {\n    display: flex;\n}\n\n.address-img{\n    background-color: #dbecf1;\n    padding: 15px;\n    border-radius: 8px;\n    margin-right: 25px;\n    height: fit-content;\n}\n\n.add-content {\n    align-self: center;\n}\n\n.add-content h3 {\n    color: #2A2A64;\n    font-weight: 600;\n    font-size: 1.25rem;\n    margin: 0;\n}\n\n.add-content p {\n    margin-bottom: 0px;\n}\n\n.add-content p a {\n    color: #2A2A64;\n}\n\n.add-content p a:hover {\n    color: #6565EE;\n}\n  .my-icon {\n    font-size: 24px;\n  }\n\n/* ==========================================================================\n   Dark theme over the shared portalbg.webp background.\n   Scoped to .cu-page-bg — this page also loads error.css (shared with\n   Error.html) and the site-wide media.css, so nothing here can leak.\n   ========================================================================== */\n.cu-page-bg {\n    position: relative;\n    /* flow-root contains the child sections' margins so the image cannot stop\n       short of the footer and let the body's white show through. */\n    display: flow-root;\n    background-color: #071823;\n    background-image: url('/Images/portalbg.webp');\n    background-repeat: no-repeat;\n    background-position: center center;\n    background-size: cover;\n    background-attachment: fixed;\n}\n\n/* iOS/Android Safari ignore fixed attachment — fall back to a scrolling cover */\n@media (max-width: 991px) {\n    .cu-page-bg {\n        background-attachment: scroll;\n        background-position: center top;\n    }\n}\n\n/* The banner carried its own SVG plus a white fade into a white page body;\n   both go now that one image runs behind everything. */\n.cu-page-bg .policy-banner {\n    background: transparent;\n}\n.cu-page-bg .get-in-touch-section {\n    background-color: transparent;\n}\n\n/* Form card — site glass recipe */\n.cu-page-bg .form-cls {\n    background-color: transparent;\n    background: linear-gradient(145deg, rgba(148, 163, 184, 0.14) 0%, rgba(148, 163, 184, 0.04) 100%);\n    -webkit-backdrop-filter: blur(12px) saturate(140%);\n            backdrop-filter: blur(12px) saturate(140%);\n    border: 1px solid rgba(255, 255, 255, 0.18);\n    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n    align-self: flex-start;\n    padding-bottom: 5rem !important;\n}\n\n/* Copy */\n.cu-page-bg .neutral-blue,\n.cu-page-bg .add-content h3 {\n    color: #ffffff;\n}\n.cu-page-bg .gray-color {\n    color: #cbd5e1;\n}\n.cu-page-bg .light-blue-color {\n    color: #22d3ee;\n}\n.cu-page-bg .add-content p {\n    color: #cbd5e1;\n}\n.cu-page-bg .add-content p a,\n.cu-page-bg .contact-us a {\n    color: #22d3ee;\n}\n.cu-page-bg .add-content p a:hover,\n.cu-page-bg .contact-us a:hover {\n    color: #73FDFF;\n}\n/* Icon chips were a pale #dbecf1 square */\n.cu-page-bg .address-img {\n    background-color: rgba(115, 253, 255, 0.12);\n}\n.cu-page-bg .my-icon {\n    color: #73FDFF;\n}\n/* The card heading is an inline-styled <p> with no class */\n.cu-page-bg .form-cls > p {\n    color: #ffffff;\n}\n        " }} />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      {" "}
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-contact-us">
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      <div className="cu-page-bg">
        {" "}
        <section className="policy-banner">
          {" "}
          <div className="container">
            {" "}
            <div className="row">
              {" "}
              <div className="col text-center">
                {" "}
                <h1 className="policy-banner-title">
                  Contact Scout for IT Monitoring Support
                </h1>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section className="get-in-touch-section">
          {" "}
          <div className="container py-5">
            {" "}
            <div className="row contact-us">
              {" "}
              <div className="col-md-6 col-lg-6 col-sm-12">
                {" "}
                <p className="light-blue-color">
                  Contact us
                </p>
                {" "}
                <h2 className="mb-3 neutral-blue">
                  Get In Touch With Us
                </h2>
                {" "}
                <p className="gray-color mb-5 ">
                  Have a question or concern? Let us know about it.
                </p>
                {" "}
                <div className="row">
                  {" "}
                  <div className="address-content">
                    {" "}
                    <div className="address-card mb-5">
                      {" "}
                      <div className="address-img">
                        {" "}
                        <i className="fa-solid fa-phone my-icon "></i>
                        {" "}
                      </div>
                      {" "}
                      <div className="add-content">
                        {" "}
                        <h3>
                        Phone
                        </h3>
                        {" "}
                        <p>
                        {"Sales: "}
                        <a href="tel:+1 603-852-6076" target="_blank">
                        +1 770-614-8246
                        </a>
                        {" "}
                        </p>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="address-card mb-5">
                      {" "}
                      <div className="address-img">
                        {" "}
                        <i className="fa-regular fa-envelope my-icon " aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <div className="add-content">
                        {" "}
                        <h3>
                        E-mail
                        </h3>
                        {" "}
                        <p>
                        {" "}
                        <a href="#" data-lx-onclick="openGmailCompose(); return false;">
                        {" sales@anisolutions.com "}
                        </a>
                        {" "}
                        </p>
                        {" "}
                      </div>
                      {" "}
                      {" "}
                    </div>
                    {" "}
                    <div className="address-card mb-5">
                      {" "}
                      <div className="address-img">
                        {" "}
                        <i className="fa-solid fa-location-dot my-icon "></i>
                        {" "}
                      </div>
                      {" "}
                      <div className="add-content">
                        {" "}
                        <h3>
                        Address
                        </h3>
                        {" "}
                        <p>
                        2182 Sandy Dr, Suite 203, State College, PA 16803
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
              <div className="col-md-5 col-lg-6 form-cls p-5 col-sm-12">
                {" "}
                <p className="" style={{"fontSize":"24px"}}>
                  {"Ready to See It in Action ? "}
                </p>
                {" "}
                {" "}
                <div id="hs-5273506afa" style={{"display":"contents"}} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
      </div>
      {" "}
      {" "}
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
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      {" "}
      <RevealOnScroll auto />
      <LegacyRuntime scripts={scripts} />
    </>
  );
}
