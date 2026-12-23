import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import HubSpotForm from '../../../../components/forms/HubSpotForm';
import LandingCaseStudies from '../../../../components/sections/LandingCaseStudies';
import LandingFaq from '../../../../components/sections/LandingFaq';
import LandingNavbar from '../../../../components/layout/LandingNavbar';
import RpiPromo from '../../../../components/sections/RpiPromo';
import Testimonials from '../../../../components/sections/Testimonials';
import WhyChooseScout from '../../../../components/sections/WhyChooseScout';
import ProductFeature from '../../../../components/sections/ProductFeature';
import { SCRIPTS } from '../../../../lib/site-scripts';
import LandingHero from '../../../../components/sections/LandingHero';
import LandingFooter from '../../../../components/sections/LandingFooter';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';
import TrialBanner from '../../../../components/sections/TrialBanner';

export const metadata: Metadata = {
  title: 'Cloud & Infrastructure Monitoring | Maximize Uptime & Performance',
  description: 'Monitor your cloud and infrastructure in real-time with AI Driven advanced analytics, automated alerts, and 24/7 performance tracking. Start Free 30 Days Trial, Today! ',
  keywords: 'ScouIT ,scoutitai,monitoring Intelligent ',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/cloud-monitoring-platform.html' },
  other: { title: 'Cloud & Infrastructure Monitoring | Maximize Uptime & Performance' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/cloud-monitoring-platform.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/lu-common.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <LandingNavbar />
      <main className="pg pg-landing" id="pg-cloud-monitoring-platform">
      <LandingHero
        badge="USA's Provider-Trusted #1 Cloud based Infra Monitoring Tool"
        title="Cloud Infrastructure Monitoring"
        highlight="Easy Setup. AI-Powered. Intelligent Insights"
        intro="Always-on monitoring for your cloud-based IT environment 24/7."
        features={[
          'Auto-discover your entire Infrastructure.',
          'Real-time Alerts & Root Cause Analysis',
          'Optimize Cost & Efficiency',
        ]}
      />
      <RpiPromo />
      <div className="container lu-container mob-feature-head-bg">
        <div className="text-center pt-2 pb-4">
          <div>
            <h2 className="pb-2 pt-2 ad-main-heading">
              <span style={{"color":"#0C6983"}}>
                AI-Powered Cloud Infrastructure Monitoring for Peak Performance
              </span>
            </h2>
            <p className="pb-2 pt-2 ad-main-desp">
              Monitor Resources • Detect Anomalies • Automate Workflows • Optimize Performance • Scale Confidently
            </p>
          </div>
        </div>
      </div>
      <ProductFeature
        variant="automated-monitoring"
        id="automated-monitoring"
        icon="/Images/Ad-marketing/Quik-onboard.svg"
        title="Quick Onboarding"
        description={"Get Started Fast With Scout's Easy & Simplified Setup"}
        accordionId="featureAccordionOne"
        panelKey="A"
        items={[
          { title: 'Instant Setup', text: 'Start monitoring in minutes with a simple setup process. A simple, intuitive dashboard guides you through the setup, making it easy for even non-technical users to get started.' },
          { title: 'Automatic System Discovery', text: 'Check network health, performance, uptime and connectivity state of SaaS apps, cloud services & other resources the network is reliant on.' },
          { title: 'Centralized Control', text: 'Monitor and manage your entire IT ecosystem—including cloud services, servers, applications, and containers—from one centralized interface.' },
          { title: 'Unified Security', text: 'Controls user access, ensuring that only authorized users can manage particular applications.' },
        ]}
        image="/Images/Ai-feature-ad.svg"
        imageAlt="Network Monitoring"
      />
      <ProductFeature
        variant="Intelligent-Alerts"
        id="intelligent-alerts"
        icon="/Images/Ad-marketing/Visualize%20Network.svg"
        title="Visualize Network"
        iconGap={' \u00a0'}
        description="Get a comprehensive, 360-degree view of your entire IT infrastructure, enabling better control and faster decision-making."
        accordionId="featureAccordionTwo"
        panelKey="B"
        items={[
          { title: 'Centralized Monitoring', text: 'Monitor cloud, servers, applications, and containers in one unified view.' },
          { title: 'Comprehensive Insights', text: 'Access real-time data on system health and performance across all environments.' },
          { title: 'Cross-Platform Insights', text: 'Seamlessly manage both cloud and on-premise systems without switching tools.' },
          { title: 'Tracking Deployments Automatically', text: 'Track requests, errors, and latency metrics for each code deployment, including built-in comparisons of code versions in a single console.' },
        ]}
        image="/Images/Ai-feature-ad2.svg"
        imageAlt="Monitoring Software"
      />
      <TrialBanner title="Take Your First Step" lead={<>Experience <b>30 days</b> of <b>Fully Functional</b>, Free IT Monitoring</>} />
      <ProductFeature
        variant="Intelligent-Alerts"
        id="ai-Powered"
        icon="/Images/Ad-marketing/Real%20Time%20Monitoring.svg"
        title="Automated Monitoring"
        description={'End to-End Cloud & Infra Monitoring, Troubleshooting, Simplified'}
        accordionId="featureAccordionThree"
        panelKey="C"
        items={[
          { title: '24/7 Monitoring', text: 'Continuously track the performance and health of your cloud infrastructure around the clock, ensuring no issues go unnoticed.' },
          { title: 'Automated Root-Cause Analysis', text: 'Review millions of metrics, events, and relationships instantly in your system to discover the underlying reasons for app issues.' },
          { title: 'Instant Detection of Issues', text: 'Detect and fix performance bottlenecks, system failures, or security breaches as they happen, preventing potential downtime.' },
          { title: 'Improved Troubleshooting', text: 'Quickly pinpoint issues by having all relevant system data in one place, enabling faster resolution and reducing downtime.' },
        ]}
        image="/Images/Ai-feature-ad1.svg"
        imageAlt="Observability Platform"
      />
      <ProductFeature
        variant="automated-monitoring"
        id="AIDrivenInsights"
        icon="/Images/Ad-marketing/Custom%20Alert%20Rules.svg"
        title={'Smart Alerts & Notifications'}
        description="Customized Notifications to Keep You Ahead of Critical Issues"
        accordionId="featureAccordionfour"
        panelKey="D"
        items={[
          { title: 'Tailored Alerts to Fit Your Needs', text: 'Customize alerts based on specific thresholds, metrics, and conditions that matter most to your infrastructure and Ops.' },
          { title: 'Multi-Channel Alerts', text: 'Stay informed with email, SMS, and in-app alerts, no matter where you are regardless location or device.' },
          { title: 'Alert History', text: 'Track incidents and recurring issues with a detailed log to improve monitoring strategies.' },
          { title: 'Real-Time Notifications', text: 'Receive instant notifications on critical issues like performance drops, outages, or security threats, ensuring quick resolution anytime, anywhere.' },
        ]}
        image="/Images/Ai-feature-ad3.svg"
        imageAlt="IT Operations"
      />
      <TrialBanner title="Effortless & Risk-Free" lead={<>Your IT Infrastructure, Monitored Free for <b>30 days</b> Try Now!</>} />
      <ProductFeature
        variant="Intelligent-Alerts"
        id="Dashboards1"
        icon="/Images/Ad-marketing/Ai.svg"
        title="AI-Driven Insights"
        description="Transforms Complex Observability Data into AI-powered Actionable Insights"
        accordionId="featureAccordionfive"
        panelKey="E"
        items={[
          { title: 'Predictive Analytics', text: 'Use AI to anticipate potential issues before they occur, allowing for proactive action and avoiding disruptions.' },
          { title: 'Anamoly Detection', text: 'Identify unusual patterns and deviations in performance automatically, helping you catch problems early.' },
          { title: 'Resource Optimization', text: 'AI helps optimize resource usage, ensuring efficient allocation and preventing over-provisioning or under-utilization.' },
          { title: 'Automated Trend Analysis', text: 'Leverage AI to analyze historical data and identify trends that drive informed decision-making for infrastructure planning.' },
        ]}
        image="/Images/Ai-feature-ad4.svg"
        imageAlt="IT Monitoring"
      />
      <ProductFeature
        variant="automated-monitoring"
        id="Dashboards"
        icon="/Images/Ad-marketing/full%20stack%20observability.svg"
        title={'Dashboards & Analytics'}
        description="All-in-One Interface For Real-Time Observability With Analytics"
        accordionId="featureAccordionSix"
        panelKey="F"
        items={[
          { title: 'Custom Dashboards', text: 'A single-pane view - Tailor dashboards to focus on the most important metrics for your business goals.' },
          { title: 'Customizable Widgets', text: 'Tailor your dashboard templates with ease using drag-and-drop widgets to focus on the key metrics for your monitoring needs.' },
          { title: 'Interactive Charts', text: 'Enables personalization of dashboards, views, and charts to suit your preferences.' },
          { title: 'Real-Time Analytics', text: 'Access up-to-date data and insights on system health, performance, and usage to make informed decisions instantly.' },
        ]}
        image="/Images/Ai-feature-ad5.svg"
        imageAlt="Smooth Operations"
        headerTag="div"
      />
      <TrialBanner title={<>Step Into <span>AI-Powered</span> IT Monitoring</>} lead={<>Fully functional for <b>30-Days.</b></>} />
      <WhyChooseScout />
      <LandingCaseStudies />
      <Testimonials />
      <LandingFaq />
      <LandingFooter formId="58c83877-f359-4b1a-8708-e87484554823" />
      </main>
      <div className="sticky-contact-button-ad">
        <BookDemoButton className="sticky-button-ad">
          <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" />
           Book Scout Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <div className="modal fade" id="scrollableModal" tabIndex={-1} aria-labelledby="scrollableModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="technology_form">
              <div className="form_header text-center">
                <img className="img-reponsive medarchLogo img-fluid mb-3" width="200" height="70" src="/Images/Scout.webp" alt="Scout" itemProp="logo" title="Scout" />
                <p className="form_heading mb-3" style={{"color":"#0C6983","fontWeight":"700"}}>
                  Start your 30-days free Scout trial today!
                </p>
                <p className="trial-note">
                  <img src="/Images/Ad-marketing/check-circle.svg" alt="" />
                   No credit card required  
                  <img src="/Images/Ad-marketing/check-circle.svg" alt="" />
                    Get up and running in under 5 minutes
                </p>
                <p className="form_para">
                  Explore on your local environment or sample data
                </p>
              </div>
              <HubSpotForm portalId="46858200" formId="36d0def0-e740-4b44-8faa-fb22569fe49a" />
              <div className="box-logos mt-3">
                <div className="row justify-content-center align-items-center">
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    <img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" className="img-fluid" alt="gdpr logo" />
                  </div>
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    <img src="/Images/Ad-marketing/capterra2.svg" className="img-fluid" alt="hippa logo" />
                  </div>
                </div>
                <div className="cta-tag mt-3 mb-md-5">
                  <p className="copyright">
                    ©2026, All Rights Reserved by Scout
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.landing} />
    </>
  );
}
