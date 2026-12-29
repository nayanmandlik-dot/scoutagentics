import '../ds/scout.css';
import './confirmation.css';
import { BookDemoButton, BookDemoLink } from '../ds/BookDemo';
import Icon from '../ds/Icon';
import SiteHeader from '../ds/SiteHeader';
import HubSpotForm from '../forms/HubSpotForm';
import BackToTop from '../interactive/BackToTop';
import GtmNoScript from '../runtime/GtmNoScript';
import SiteScripts from '../runtime/SiteScripts';
import SiteFooter from '../site/SiteFooter';
import { SCRIPTS } from '../../lib/site-scripts';

const NEXT = [
  { href: 'https://www.scoutitai.com/blog/', icon: 'book', label: 'Blogs' },
  { href: 'https://www.scoutitai.com/Case-Studies.html', icon: 'clipboard', label: 'Case Studies' },
] as const;

/** The page after a form or a booking on the advert pages (/lu/thank-you.html and /lu/scheduled-call.html). `id` is the id of <main>. */
export default function Confirmation({ id }: { id: string }) {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc"><SiteHeader /></div>
      <main className="pg pg-page" id={id}>
        <div className="ty-page-bg">
          <section className="cfm">
            <div className="sc-wrap">
              <div className="cfm-mark" aria-hidden="true">
                <svg viewBox="0 0 200 200" fill="none" focusable="false">
                  <circle className="cfm-orbit" cx="100" cy="100" r="92" /><circle className="cfm-ring" cx="100" cy="100" r="72" />
                  <circle className="cfm-disc" cx="100" cy="100" r="52" />
                  <path className="cfm-tick" d="M77 101l16 16 31-33" pathLength="1" />
                  <g className="cfm-moon"><circle cx="100" cy="8" r="5" /></g>
                </svg>
              </div>
              <h1>Thank You!</h1>
              <p className="cfm-lead">A consultant will be in touch with you shortly.</p>
              <BookDemoLink className="cfm-book">Schedule a Meeting<Icon name="arrow" /></BookDemoLink>

              <div className="cfm-next">
                <h2 className="form-heading">Meanwhile, feel free to browse our latest insights and updates.</h2>
                <ul>
                  {NEXT.map(({ href, icon, label }) => <li key={label}><a href={href}><i><Icon name={icon} /></i>{label}<Icon name="arrow" /></a></li>)}
                </ul>
              </div>
              <p className="cfm-note">We’re excited to support you, whether you&apos;re a consultant, <span className="cfm-nb">start-up</span>, enterprise, or IT organization. We look forward to working with you!</p>
              <p className="cfm-bye">Have a wonderful day, and I look forward to speaking with you soon!</p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">Book a Demo</BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <div className="modal fade pt-5" id="scrollableModal" tabIndex={-1} aria-label="Contact Scout" aria-hidden="true">
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content p-4">
            <div className="modal-header">
              <img src="/Images/Scout.webp" alt="Scout" className="logo" />
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div className="modal-body">
              <HubSpotForm region="na1" portalId="46858200" formId="cff9fb26-c5e0-4dc7-adb4-5802511c4d53" />
              <div className="trust-form">
                <div className="row text-center pt-2 pb-2 justify-content-center g-4">
                  <div className="col-auto"><img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" alt="Capterra Shortlist 2024 badge" className="img-fluid" /></div>
                  <div className="col-auto"><img src="/Images/Ad-marketing/capterra2.svg" alt="Capterra award badge" className="img-fluid" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SiteScripts scripts={SCRIPTS.hotjar} />
    </>
  );
}
