import '../site/site-footer.css';
import { formCss } from '../assessment/form-css';
import HubSpotForm from '../forms/HubSpotForm';

/** The sign-up's short button and small consent line, on top of the site's dark form look. */
const FORM_CSS = `${formCss}
.hs-button.primary, input[type=submit].hs-button { width: auto !important; min-height: 48px !important; background: #27d0f5 !important; }
.hs-form-field { margin-bottom: 14px !important; }
.inputs-list { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.hs-form-booleancheckbox-display { display: flex !important; align-items: flex-start; gap: 10px; font-size: 15px !important; font-weight: 400 !important; }
.hs-form-booleancheckbox-display input { flex: none; width: 19px !important; height: 19px !important; margin: 2px 0 0 !important; accent-color: #38d5f5; }
.hs-form-booleancheckbox-display > span { margin: 0 !important; padding: 0 !important; }`;

/** Footer of the advert landing pages in the site footer's design: newsletter, address and copyright, no links to other pages. */
export default function AdFooter({ formId }: { formId: string }) {
  return (
    <footer className="sf adf" aria-label="Site footer">
      <div className="sf-container">
        <section className="sf-newsletter" aria-labelledby="adf-title">
          <div>
            <h2 id="adf-title" className="sf-newsletter-title">Newsletter</h2>
            <p className="sf-newsletter-desc">Stay updated on insights, trends &amp; updates. Subscribe now!</p>
          </div>
          <div className="adf-form"><HubSpotForm portalId="46858200" formId={formId} cssRequired={FORM_CSS} /></div>
        </section>
        <div className="adf-main">
          <img src="/Images/Scout-footer.webp" alt="Scout Logo" width={378} height={125} className="sf-logo" loading="lazy" />
          <address>
            <span>sales@anisolutions.com</span>
            <span><b>USA</b> 2182 Sandy Dr, Suite 104, State College, PA 16803</span>
          </address>
          <p>2025 Scout AI-US66890549 Patent Pending</p>
        </div>
        <p className="adf-copy">©2026, All Rights Reserved by Scout</p>
      </div>
    </footer>
  );
}
