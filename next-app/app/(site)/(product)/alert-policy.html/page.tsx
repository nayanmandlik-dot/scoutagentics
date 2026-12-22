import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import FeatureHighlights from '../../../../components/sections/FeatureHighlights';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Alert Policies for Proactive Monitoring | Scout',
  description: 'Set up and manage alert policies with Scout Monitoring. Stay informed about network and application performance with customized notifications.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace , Alert policy',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/alert-policy.html' },
  other: { title: 'Alert Policies for Proactive Monitoring | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-article" id="pg-alert-policy">
      <div className="hgi-page-bg">
        <section className="py-5" style={{"paddingBottom":"0rem !important"}}>
          <div className="container py-5" style={{"paddingBottom":"3rem !important","marginBottom":"-40px"}}>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <a href="/" style={{"color":"#6d6b6b","textDecoration":"none"}}>
                    <i className="fa-solid fa-house"></i>
                    Home
                  </a>
                </li>
                <li className="breadcrumb-item">
                  <a href="/Help-guide.html" style={{"color":"#6d6b6b","textDecoration":"none"}}>
                    Help Guides
                  </a>
                </li>
                <li className="breadcrumb-item active" aria-current="page" style={{"color":"#0C6983","fontWeight":"400"}}>
                  <b>
                    Alert Policies
                  </b>
                </li>
              </ol>
            </nav>
          </div>
        </section>
        <section className="alert-overview-section">
          <div className="container">
            <div className="alert-title">
              <h1>
                Alert Global Policies (AGP)
              </h1>
            </div>
            <div className="alert-p">
              <p>
                You can configure alerts from this screen.
              </p>
              <h3>
                Manage Alert Global Policies
              </h3>
              <div className="alert-list">
                <ul>
                  <li>
                    All AGPs are listed here.
                  </li>
                  <li>
                    AGP can be deleted by clicking on the Trash (
                    <img src="/Images/Help-guides/trash.svg" alt="Delete" className="img-fluid" />
                    ) icon.
                  </li>
                  <li>
                    Click on an AGP name to modify AGP details.
                  </li>
                  <li>
                    To create a new AGP click the Create Alert Global Policy button.
                  </li>
                </ul>
              </div>
              <div className="alert-img">
                <img src="/Images/Help-guides/alert-describe-1.png" alt="Alert policy configuration screenshot" className="img-fluid" />
              </div>
            </div>
            <div className="description">
              <div className="alert-list-title">
                <h3>
                  Create Alert Global Policy
                </h3>
                <div className="app-list">
                  <ul>
                    <li>
                      Enter AGP Name and Description.
                    </li>
                    <li>
                      AGP should have at least one Alert Monitor Setting.
                    </li>
                    <li>
                      AGP cannot have two Alerts with the same Alert Monitor Type.
                    </li>
                    <li>
                      Click Submit after filling in all details.
                    </li>
                    <li>
                      All AGPs will be listed on the Manage Alert Global Policies screen.
                    </li>
                  </ul>
                </div>
                <div className="app-img">
                  <img src="/Images/Help-guides/Alert-describe-2.png" alt="Alert settings screenshot" className="img-fluid" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <FeatureHighlights />
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop alwaysVisible />
      <GtmNoScript />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
