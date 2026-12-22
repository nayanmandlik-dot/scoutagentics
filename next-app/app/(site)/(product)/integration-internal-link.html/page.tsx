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
import { BookDemoButton, BookDemoLink } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Scout Integrations | Connect Cloud Tools & Services',
  description: 'Connect and manage cloud services effortlessly with Scout Integration Apps. Enhance efficiency and streamline operations.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/integration-internal-link.html' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/integration-link.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/banner.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-integration-internal-link">
      <section className="py-5">
      </section>
      <section style={{"backgroundColor":"#1d8b9a","padding":"80px","marginTop":"-70px"}}>
        <div className="container">
          <div>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <a href="/" style={{"color":"#c3c3c3"}}>
                    <i className="fa-solid fa-house"></i>
                    {" Home"}
                  </a>
                </li>
                <li className="breadcrumb-item active" aria-current="page" style={{"color":"white","textDecoration":"none"}}>
                  Integration
                </li>
              </ol>
            </nav>
          </div>
          <div className="row mt-4">
            <div className="col text-center">
              <div>
                <p className="sub-title">
                  Integration Overview
                </p>
                <h2 className="main-location-head">
                  Integration
                </h2>
                <p className="sub-title-1">
                  Seamlessly Integrate with Popular SaaS Applications
                </p>
                <button type="button" className="btn btn-primary book-a-demo-usecase" title="Schedule a Demo">
                  <BookDemoLink style={{"textDecoration":"none","color":"white"}}>
                    {" Take a Product Tour "}
                  </BookDemoLink>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="helpguides-section">
        <div className="container">
          <div className="row gy-4">
            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-3 ">
              <div className="help-guide-card  position-relative box-card">
                <div className="icon  help-guide-img">
                  <img src="/Images/Ingrations/zoom.svg" className="img-fluid" alt="Dashboard overview" />
                </div>
                <div className="card-body">
                  <div className="help-guide-title">
                    <p>
                      Zoom allows users to create and join virtual meeting rooms where they can communicate with each other using video, and audio. Additional features can give participants the ability to share their screen, share files, and use text chat within the meeting group or privately with others in the meeting.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-3">
              <div className="help-guide-card  position-relative box-card">
                <div className="icon  help-guide-img">
                  <img src="/Images/Ingrations/hubspot.svg" className="img-fluid" alt="webinar" />
                </div>
                <div className="card-body">
                  <div className="help-guide-title">
                    <p>
                      {"HubSpot empowers businesses to create compelling website content, drive targeted traffic, convert visitors into leads, nurture those leads into loyal customers, and deliver exceptional customer support.HubSpot's customer platform offers all the tools and integrations you need to grow your business."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-3">
              <div className="help-guide-card  position-relative box-card">
                <div className="icon  help-guide-img">
                  <img src="/Images/Ingrations/salesforce.svg" className="img-fluid" alt="webinar" />
                </div>
                <div className="card-body">
                  <div className="help-guide-title">
                    <p>
                      Salesforce helps businesses keep track of customer interactions and sales data. It can manage leads, contacts, opportunities, and cases. Salesforce also offers several features to help businesses automate their sales and marketing processes, such as email marketing, lead capture, and lead scoring.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-3 ">
              <div className="help-guide-card  position-relative box-card">
                <div className="icon  help-guide-img">
                  <img src="/Images/Ingrations/Dropbox.svg" className="img-fluid" alt="Dashboard overview" />
                </div>
                <div className="card-body">
                  <div className="help-guide-title">
                    <p>
                      Dropbox is a popular cloud file storage or file hosting service. It enables individual users and businesses to store,locate, manage, and share digital assets from a centralized location. Dropbox allows users to save files within online folders and sync them across devices.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-3">
              <div className="help-guide-card  position-relative box-card">
                <div className="icon  help-guide-img">
                  <img src="/Images/Ingrations/servicenow.svg" className="img-fluid" alt="webinar" />
                </div>
                <div className="card-body">
                  <div className="help-guide-title">
                    <p>
                      ServiceNow has been an integral part of the IT world for two decades.Founded in 2004 by former Peregrine Systems CTO Fred Luddy, ServiceNow began its existence on a single laptop run out of a home office, supported by one employee and a handful of dedicated volunteers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-3">
              <div className="help-guide-card  position-relative box-card">
                <div className="icon  help-guide-img">
                  <img src="/Images/Ingrations/sap.svg" className="img-fluid" alt="webinar" />
                </div>
                <div className="card-body">
                  <div className="help-guide-title">
                    <p>
                      SAP facilitates information flow and data processing across all parts of your business. You can find SAP modules designed for different parts of an enterprise, ranging from finance to supply chain management. In other words, SAP clientele reaches far and wide, including local companies and global corporations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12 mb-3 ">
              <div className="help-guide-card  position-relative box-card">
                <div className="icon  help-guide-img">
                  <img src="/Images/Ingrations/Zendesk.svg" className="img-fluid" alt="Dashboard overview" />
                </div>
                <div className="card-body">
                  <div className="help-guide-title">
                    <p>
                      What is Zendesk and what is its purpose? - GrowthDot Zendesk is primarily used to serve, support, and engage customers. It helps companies manage all their customer interactions in one place for more efficient customer service. The software turns all customer inquiries into manageable tickets to ensure every issue is tracked and resolved promptly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12 mb-3">
              <div className="help-guide-card  position-relative box-card">
                <div className="icon  help-guide-img">
                  <img src="/Images/Ingrations/team.svg" className="img-fluid" alt="webinar" />
                </div>
                <div className="card-body">
                  <div className="help-guide-title">
                    <p>
                      A meeting app is a software platform used during an online meeting to enhance collaboration and workflow. What are the advantages of apps for meetings? Teams meeting apps help facilitate collaboration, enhance team productivity, and drive results during and after a meeting.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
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
