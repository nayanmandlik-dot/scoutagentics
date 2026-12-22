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
  title: 'Monitoring Points: Network, App & Cloud | Scout',
  description: 'Learn how to use Scout monitoring points to track performance, detect issues, and ensure reliable application monitoring.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/monitoring-points.html' },
  other: { title: 'Monitoring Points for Network, App & Cloud Visibility | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-article" id="pg-monitoring-points">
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
                    Monitoring Point
                  </b>
                </li>
              </ol>
            </nav>
          </div>
        </section>
        <section className="Dashboard-overview-section">
          <div className="container">
            <div className="dashboard-title">
              <h1>
                Manage Monitoring Point
              </h1>
            </div>
            <div className="dashboard-p">
              <p>
                <strong>
                  Administrator
                </strong>
                {" and "}
                <strong>
                  Power User
                </strong>
                {" can "}
                <strong>
                  Manage Monitoring Point.
                </strong>
                {" Click "}
                <strong>
                  {"ManageIT > Manage MPs"}
                </strong>
                {" option for MP screen."}
              </p>
              <div className="dashboard-list">
                <ul>
                  <li>
                    <strong>
                      Manage Monitoring Point :
                    </strong>
                  </li>
                  <ul>
                    <li>
                      {"All "}
                      <strong>
                        Monitoring Points
                      </strong>
                      {" associated with your account are listed here."}
                    </li>
                    <li>
                      MP active/inactive status can be checked from Connection Status column.
                    </li>
                    <li>
                      {"You can remove a MP by clicking on the "}
                      <strong>
                        (
                        <img src="/Images/Help-guides/trash.svg" alt="Delete" />
                        )
                      </strong>
                      {" Trash symbol."}
                    </li>
                    <li>
                      All Monitoring Points associated with your account are visible on Global Map on the location where it exists.
                    </li>
                    <li>
                      When you hover over a location, you can view the Name and Alerts Count for that Monitoring Points on the Global Map.
                    </li>
                    <li>
                      Based on the Alert Count the colour visibility of Marker Points are changed for that Monitoring Points on a Global Map. Where green marker show alert count is normal, yellow when alerts count is increased, And red when alert count is high.
                    </li>
                    <li>
                      To create a new Monitoring Point, click on the Add Monitoring Point button.
                    </li>
                  </ul>
                </ul>
              </div>
            </div>
            <div className="description">
              <div className="dashboard-list-title">
                <div className="dashboard-img">
                  <img src="/Images/Help-guides/monitoring-points-2.png" alt="Cloud Network Observability Dashboard - Scout" className="img-fluid" />
                </div>
              </div>
            </div>
            <div className="dashboard-p">
              <div className="dashboard-list">
                <ul>
                  <li>
                    Create a MP :
                  </li>
                  <ul>
                    <li>
                      A Monitoring Point references the device location/time zone where your application will be monitored from.
                    </li>
                    <li>
                      After a successful subscription, the Admin should first create a MP.
                    </li>
                    <li>
                      {"Select type Auto Create Cloud MP>MP type, to create Cloud MP. Enter MP Name. Select Time Zone where you want to monitor the application. It will take 3-4 minutes to get MP created."}
                    </li>
                    <li>
                      We will email you at the email address used to register for your Scout account once the MP is successfully created or if it fails.
                    </li>
                    <li>
                      Select Download Docker Compose File MP type to download MP.
                    </li>
                    <li>
                      Enter MP Name. Select the desired Time Zone where you want to monitor the application and click Get Instruction.
                    </li>
                    <li>
                      You will see a list of instructions to download and install MP.
                    </li>
                    <li>
                      Follow the instruction to install the MP on your server.
                    </li>
                  </ul>
                </ul>
              </div>
            </div>
            <div className="description">
              <div className="dashboard-list-title">
                <div className="dashboard-img">
                  <img src="/Images/Help-guides/monitoring-point-3.png" alt="Cloud Network Observability Dashboard - Scout" className="img-fluid" />
                </div>
                <div className="dashboard-img">
                  <img src="/Images/Help-guides/monitoring-point-4.png" alt="Cloud Network Observability Dashboard - Scout" className="img-fluid" />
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
