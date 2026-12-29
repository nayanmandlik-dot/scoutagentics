import HubSpotForm from '../forms/HubSpotForm';

/** Free trial popup of the advert landing pages; any button with data-bs-target="#scrollableModal" opens it. Needs Bootstrap (SCRIPTS.landing). */
export default function TrialModal({ formId }: { formId: string }) {
  return (
    <div className="modal fade" id="scrollableModal" tabIndex={-1} aria-labelledby="scrollableModalLabel" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="technology_form">
            <button type="button" className="btn-close" style={{ float: 'right' }} data-bs-dismiss="modal" aria-label="Close" />
            <div className="form_header text-center">
              <img className="img-reponsive medarchLogo img-fluid mb-3" width="200" height="70" src="/Images/Scout.webp" alt="Scout" itemProp="logo" title="Scout" />
              <p className="form_heading mb-3" id="scrollableModalLabel" style={{ color: '#0C6983', fontWeight: '700' }}>Start your 30-days free Scout trial today!</p>
              <p className="trial-note">
                <img src="/Images/Ad-marketing/check-circle.svg" alt="" />{' No credit card required '}
                <img src="/Images/Ad-marketing/check-circle.svg" alt="" />{' Get up and running in under 5 minutes'}
              </p>
              <p className="form_para">Explore on your local environment or sample data</p>
            </div>
            <HubSpotForm region="na1" portalId="46858200" formId={formId} />
            <div className="box-logos mt-3">
              <div className="row justify-content-center align-items-center">
                <div className="col-3 col-lg-2 col-xl-2 text-center"><img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" className="img-fluid" alt="Capterra Shortlist badge" /></div>
                <div className="col-3 col-lg-2 col-xl-2 text-center"><img src="/Images/Ad-marketing/capterra2.svg" className="img-fluid" alt="Capterra award badge" /></div>
              </div>
              <div className="cta-tag mt-3 mb-md-5"><p className="copyright">©2026, All Rights Reserved by Scout</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
