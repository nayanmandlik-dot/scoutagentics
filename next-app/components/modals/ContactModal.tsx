// Generated from the live site by scripts/migrate; safe to edit by hand.
import HubSpotForm from '../forms/HubSpotForm';

export default function ContactModal({ logo, badgeAlt }: { logo: string; badgeAlt: string }) {
  return (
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
              <img className="img-reponsive medarchLogo img-fluid mb-3" width="200" height="70" src={logo} alt="Scout" itemProp="logo" title="Scout" />
              {" "}
              <p className="form_heading mb-3" style={{"color":"#0C6983","fontWeight":"700"}}>
                Start your journey with Scout today!
              </p>
              {" "}
              {" "}
              {" "}
              <p className="form_para">
                {"Have questions? Drop a note for our team and we’ll get back to you as soon as possible. "}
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
                  <img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" className="img-fluid" alt={badgeAlt} />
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
  );
}
