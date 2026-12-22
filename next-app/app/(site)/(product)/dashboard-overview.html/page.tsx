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
  title: 'Monitoring Dashboard Overview & Real-Time Insights | Scout',
  description: 'Get an overview of Scout dashboard features, including real-time data, performance metrics, and easy navigation for effective monitoring',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/dashboard-overview.html' },
  other: { title: 'Monitoring Dashboard Overview & Real-Time Insights | Scout' },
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
      <main className="pg pg-article" id="pg-dashboard-overview">
      <div className="hgi-page-bg">
        <section className="py-5" style={{"paddingBottom":"0rem !important"}}>
          <div className="container py-5" style={{"paddingBottom":"3rem !important","marginBottom":"-40px"}}>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <a href="/" style={{"color":"#6d6b6b","textDecoration":"none"}}>
                    HomePage
                  </a>
                </li>
                <li className="breadcrumb-item">
                  <a href="/Help-guide.html" style={{"color":"#6d6b6b","textDecoration":"none"}}>
                    Help Guides
                  </a>
                </li>
                <li className="breadcrumb-item active" aria-current="page" style={{"color":"#0C6983","fontWeight":"400"}}>
                  <b>
                    {"Dashboard Overview "}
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
                Dashboard Overview
              </h1>
            </div>
            <div className="dashboard-p">
              <p>
                {"You can easily view the stats of the applications being monitored using the Dashboards screens. We provide three types of "}
                <a href="https://portal.scoutitmonitor.com/Account/Login" target="_blank" className="external-portal-links">
                  dashboards
                </a>
                {" to deliver high-level insights."}
              </p>
              <div className="dashboard-list">
                <ul>
                  <li>
                    Home
                  </li>
                  <li>
                    Monitoring Stats
                  </li>
                  <li>
                    Observability Dashboard
                  </li>
                </ul>
              </div>
            </div>
            <div className="description">
              <div className="dashboard-list-title">
                <h3>
                  Home
                </h3>
                <p>
                  {"The "}
                  <a href="https://portal.scoutitmonitor.com/Account/Login" target="_blank" className="external-portal-links">
                    Home
                  </a>
                  {" dashboard provides details on active applications and monitoring points that are connected to your account, such as :"}
                </p>
                <div className="dashboard-list">
                  <ul>
                    <li>
                      If any monitoring points are down.
                    </li>
                    <li>
                      The various locations of the monitoring points.
                    </li>
                    <li>
                      The number of active Applications, Monitoring Points, Alerts, and Scout Users.
                    </li>
                  </ul>
                </div>
                <div className="dashboard-img">
                  <img src="/Images/Help-guides/Dashboard-Overview.png" alt="Cloud Network Observability Dashboard - Scout" className="img-fluid" fetchPriority="high" loading="eager" />
                </div>
              </div>
            </div>
            <div className="description pt-4">
              <div className="dashboard-list-title">
                <h3>
                  Monitoring Stats
                </h3>
                <div className="dashboard-list">
                  <ul>
                    <li>
                      {"The "}
                      <a href="https://portal.scoutitmonitor.com/Account/Login" target="_blank" className="external-portal-links">
                        Monitoring Stats
                      </a>
                      {" dashboard gives you insight into the Latency, Data loss values and Data Jitter values of all your applications from each individual monitoring point."}
                    </li>
                    <li>
                      You can view live stats by clicking on the blue tile for a specific monitoring point to see real-time monitoring values from the last hour.
                    </li>
                    <li>
                      The Monitoring Stats dashboard also captures historical data, so you can review performance on a specific date with the help of the date picker.
                    </li>
                  </ul>
                </div>
                <div className="dashboard-img">
                  <div className="dashboard-img-flow pt-4">
                    <img src="/Images/Help-guides/Monitoring-stats-1.png" alt="Cloud Network Observability Dashboard - Scout" className="img-fluid" />
                  </div>
                  <div className="dashboard-img-flow pt-4">
                    <img src="/Images/Help-guides/Monitoring-stats-2.png" alt="Cloud Network Observability Dashboard - Scout" className="img-fluid" />
                  </div>
                  <div className="dashboard-img-flow pt-4">
                    <img src="/Images/Help-guides/Monitoring-stas-3.png" alt="Cloud Network Observability Dashboard - Scout" className="img-fluid" />
                  </div>
                  <div className="dashboard-img-flow pt-4">
                    <img src="/Images/Help-guides/monitoring-stats-4.png" alt="Cloud Network Observability Dashboard - Scout" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <FeatureHighlights />
      </div>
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
