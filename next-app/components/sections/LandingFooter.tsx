import HubSpotForm from '../forms/HubSpotForm';

/** Footer of the /lu/ landing pages: address and newsletter form. */
export default function LandingFooter({ formId }: { formId: string }) {
  return (
    <section className="footer pt-5 pb-3 footer-ad">
      <div className="container lu-container row justify-content-between">
        <div className="col-lg-6 col-xl-6 col-md-12 col-sm-12">
          <div className="mb-3"><img src="/Images/Scout-footer.webp" alt="Scout Logo" className="footer-logo mb-3" /></div>
          <p className="text-white"><i className="fa-solid fa-envelope"></i>&ensp;sales@anisolutions.com</p>
          <div className="align-items-center gap-2"><img src="/Images/Ad-marketing/usa-flag.svg" alt="USA Flag" className="img-fluid usa-flag mb-2" /> <strong>USA</strong></div>
          <p className="mb-0">2182 Sandy Dr, Suite 104, State College, PA 16803</p>
          <p className="mt-3 copy">2025 Scout AI-US66890549 Patent Pending</p>
        </div>
        <div className="footer-right col-lg-6 col-xl-6 col-md-12 col-sm-12">
          <div className="newsletter">
            <h3>Newsletter</h3>
            <p>Stay updated on insights, trends &amp; updates. Subscribe now!</p>
            <div><HubSpotForm portalId="46858200" formId={formId} /></div>
          </div>
        </div>
      </div>
      <br />
      <div className="footer-copyright">
        <div className="container">
          <hr />
          <p className="text-center mt-2" style={{ color: '#C6E0E0' }}>©2025, All Rights Reserved by Scout</p>
        </div>
      </div>
    </section>
  );
}
