// Generated from the live site by scripts/migrate; safe to edit by hand.
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import FeatureHighlights from '../../../../components/sections/FeatureHighlights';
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
      <meta name="author" content="Scout" />
      <meta name="keywords" content="agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace , Alert policy" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" sizes="96x96" href="/Images/favicon-96x96.png" />
      <link rel="icon" type="image/svg+xml" href="/Images/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/Images/logoforios.png" />
      <title>
        Alert Policies for Proactive Monitoring | Scout
      </title>
      <meta name="title" content="Alert Policies for Proactive Monitoring | Scout" />
      <meta name="description" content="Set up and manage alert policies with Scout Monitoring. Stay informed about network and application performance with customized notifications." />
      <link rel="canonical" href="https://www.scoutagentics.com/alert-policy.html" />
      {" "}
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-article" id="pg-alert-policy">
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      <div className="hgi-page-bg">
        {" "}
        <section className="py-5" style={{"paddingBottom":"0rem !important"}}>
          {" "}
          <div className="container py-5" style={{"paddingBottom":"3rem !important","marginBottom":"-40px"}}>
            {" "}
            <nav aria-label="breadcrumb">
              {" "}
              <ol className="breadcrumb">
                {" "}
                <li className="breadcrumb-item">
                  <a href="/" style={{"color":"#6d6b6b","textDecoration":"none"}}>
                    <i className="fa-solid fa-house"></i>
                    Home
                  </a>
                </li>
                {" "}
                <li className="breadcrumb-item">
                  <a href="/Help-guide.html" style={{"color":"#6d6b6b","textDecoration":"none"}}>
                    Help Guides
                  </a>
                </li>
                {" "}
                <li className="breadcrumb-item active" aria-current="page" style={{"color":"#0C6983","fontWeight":"400"}}>
                  <b>
                    Alert Policies
                  </b>
                </li>
                {" "}
              </ol>
              {" "}
            </nav>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section className="alert-overview-section">
          {" "}
          <div className="container">
            {" "}
            <div className="alert-title">
              {" "}
              <h1>
                Alert Global Policies (AGP)
              </h1>
              {" "}
            </div>
            {" "}
            <div className="alert-p">
              {" "}
              <p>
                You can configure alerts from this screen.
              </p>
              {" "}
              <h3>
                Manage Alert Global Policies
              </h3>
              {" "}
              <div className="alert-list">
                {" "}
                <ul>
                  {" "}
                  <li>
                    All AGPs are listed here.
                  </li>
                  {" "}
                  <li>
                    AGP can be deleted by clicking on the Trash (
                    <img src="/Images/Help-guides/trash.svg" alt="Delete" className="img-fluid" />
                    ) icon.
                  </li>
                  {" "}
                  <li>
                    Click on an AGP name to modify AGP details.
                  </li>
                  {" "}
                  <li>
                    To create a new AGP click the Create Alert Global Policy button.
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
              <div className="alert-img">
                {" "}
                <img src="/Images/Help-guides/alert-describe-1.png" alt="Alert policy configuration screenshot" className="img-fluid" />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="description">
              {" "}
              {" "}
              <div className="alert-list-title">
                {" "}
                <h3>
                  Create Alert Global Policy
                </h3>
                {" "}
                <div className="app-list">
                  {" "}
                  <ul>
                    {" "}
                    <li>
                      Enter AGP Name and Description.
                    </li>
                    {" "}
                    <li>
                      AGP should have at least one Alert Monitor Setting.
                    </li>
                    {" "}
                    <li>
                      AGP cannot have two Alerts with the same Alert Monitor Type.
                    </li>
                    {" "}
                    <li>
                      Click Submit after filling in all details.
                    </li>
                    {" "}
                    <li>
                      All AGPs will be listed on the Manage Alert Global Policies screen.
                    </li>
                    {" "}
                  </ul>
                  {" "}
                </div>
                {" "}
                <div className="app-img">
                  {" "}
                  <img src="/Images/Help-guides/Alert-describe-2.png" alt="Alert settings screenshot" className="img-fluid" />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
      </div>
      {" "}
      {" "}
      <FeatureHighlights />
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
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      {" "}
      <RevealOnScroll auto />
      <LegacyRuntime scripts={scripts} />
    </>
  );
}
