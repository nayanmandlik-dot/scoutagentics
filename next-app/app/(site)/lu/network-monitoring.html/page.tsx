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
import { BookDemoButton, BookDemoLink } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'AI-Driven Network Monitoring Software',
  description: 'Scout - Automated and Real Time Continuous monitoring ,Analysis, and Optimisation of Network. AI Driven Insights for Quick Network Issue Resolution.',
  keywords: 'ScouIT ,scoutitai,monitoring Intelligent ',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/network-monitoring.html' },
  other: { title: 'AI-Driven Network Monitoring Software' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/network-monitoring.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/lu-common.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <LandingNavbar />
      <main className="pg pg-landing" id="pg-network-monitoring">
      <LandingHero
        badge="USA's Provider-Trusted #1 Network Monitoring Software"
        title="AI-Powered Network Monitoring"
        highlight="Easy Setup, Intelligent Insights"
        intro="Empowering IT teams with end-to-end network monitoring for maximum efficiency."
        features={[
          'Auto-discover your entire network',
          'Automated Alerts & Root Cause Analysis',
          'AI-Driven Actionable Insights for IT Leaders',
        ]}
      />
      <RpiPromo />
      <div className="container lu-container mob-feature-head-bg">
        <div className="text-center pt-2 pb-4">
          <div>
            <h2 className="pb-2 pt-2 ad-main-heading">
              <span style={{"color":"#0C6983"}}>
                Simplified Enterprise Monitoring, with AI-Powered Precision!
              </span>
            </h2>
            <p className="pb-2 pt-2 ad-main-desp">
              Without AI, businesses face costly IT disruptions. Scout delivers real-time insights, predictive analytics, and automated responses for smooth operations.
            </p>
          </div>
        </div>
      </div>
      <ProductFeature
        variant="automated-monitoring"
        id="automated-monitoring"
        icon="/Images/Ad-marketing/Quik-onboard.svg"
        title="Quick Onboarding"
        description="Effortlessly configure and launch network monitoring with minimal manual effort."
        accordionId="featureAccordionOne"
        panelKey="A"
        items={[
          { title: 'Easy Setup & Deployment', text: 'Enables quick installation with minimal configuration, allowing seamless network monitoring without complex setup.' },
          { title: 'Auto-Discovery & Instant Setup', text: 'Automatically detects all network devices, connections, and traffic patterns. Eliminates manual configurations with zero-touch deployment.' },
          { title: 'Pre-Built Monitoring Templates', text: 'Provides ready-made configurations to accelerate network monitoring setup reducing manual efforts.' },
          { title: 'Intuitive User Interface', text: 'Simple, guided workflows make it easy for teams to start network monitoring quickly.' },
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
        description="Get real-time, end-to-end visibility with automated topology mapping and interactive monitoring."
        accordionId="featureAccordionTwo"
        panelKey="B"
        items={[
          { title: 'Automated Network Mapping', text: 'Instantly detect and map all devices with real-time network monitoring.' },
          { title: 'Network Traffic Flow Analysis', text: 'Track data movement between devices, analyze traffic patterns, and optimize bandwidth for seamless performance.' },
          { title: 'Distributed Network Monitoring', text: 'Get real-time visibility across all locations and devices. AI-powered insights network ensure optimal performance and fast issue resolution.' },
          { title: 'Customizable Network Views', text: 'Filter devices, highlight critical assets, and tailor dashboards for a focused and efficient network monitoring experience.' },
        ]}
        image="/Images/Ai-feature-ad2.svg"
        imageAlt="Monitoring Software"
      />
      <div className="network-section-2">
        <div className="container lu-container">
          <div className="row align-items-center">
            <div className="col-lg-7 col-md-12 col-sm-12 d-flex flex-column align-items-lg-start align-items-center text-lg-start text-center">
              <h1 className="network-title">
                {"Take Your "}
                <b>
                  <span style={{"display":"inline-grid"}}>
                    First Step
                    <img src="/Images/Ad-marketing/heading-img-line.svg" alt="Line Decoration" className="img-fluid text-line" />
                  </span>
                </b>
              </h1>
              <p className="network-subtitle">
                {"Experience "}
                <b>
                  30 days
                </b>
                {" of "}
                <b>
                  Fully Functional
                </b>
                , Free IT Monitoring
              </p>
              <div className="network-buttons">
                <a href="#">
                  {" "}
                  <button type="button" className="btn btn-outline-primary me-2 netwok-start-your-free-1" {...{ alt: "Start your 30-Days Free Trial" }} title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
                    30-Days Free Trial
                  </button>
                  {" "}
                </a>
                {" "}
                <button type="button" className="btn btn-primary network-book-a-demo-1" title="Schedule a Demo" style={{"backgroundColor":"#0C6983"}}>
                  <BookDemoLink style={{"textDecoration":"none","color":"white"}}>
                    {" "}
                    <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" />
                    {"  Book a Scout Demo "}
                  </BookDemoLink>
                </button>
              </div>
              <div className="p-0 p-md-2  mt-0 mt-md-3">
                <p className="trial-note-network">
                  <span style={{"marginRight":"20px"}}>
                    <img src="/Images/right-green-tick.png" alt="" />
                    {" Cancel Anytime "}
                  </span>
                  {" "}
                  <span>
                    <img src="/Images/right-green-tick.png" alt="" />
                     No credit card required
                  </span>
                </p>
              </div>
            </div>
            <div className="col-lg-5 col-md-12 col-sm-12 text-center mt-lg-0">
              <img src="/Images/Ad-marketing/hook-banner-img-1.png" alt="AI Monitoring Tool" className="img-fluid hook-img" />
            </div>
          </div>
        </div>
      </div>
      <ProductFeature
        variant="Intelligent-Alerts"
        id="ai-Powered"
        icon="/Images/Ad-marketing/Real%20Time%20Monitoring.svg"
        title="Automated Monitoring"
        description="Optimize ITOPs performance with real-time AI-Powered Network monitoring and Solutions."
        accordionId="featureAccordionThree"
        panelKey="C"
        items={[
          { title: 'RealTime Network Monitoring', text: "Continuously monitor your network's health and performance with AI-powered real-time insights. Detect anomalies instantly, prevent downtime, and optimize systems with instant alerts." },
          { title: '24/7 Anomaly Detection', text: 'Automatically identify unusual network behavior and trigger alerts before issues escalate.Detect deviations automatically, reduce false positives, and ensure system reliability.' },
          { title: 'Automatic Root-Cause Analysis', text: 'Quickly identify the root cause of issues with AI-driven automated analysis. Reduce troubleshooting time and resolve problems faster with intelligent insights.' },
          { title: 'Reduced Operational Costs', text: 'Helps reduce operational costs by streamlining processes, improving efficiency, minimizing downtime, and enabling proactive decision-making.' },
        ]}
        image="/Images/Ai-feature-ad1.svg"
        imageAlt="Observability Platform"
      />
      <ProductFeature
        variant="automated-monitoring"
        id="AIDrivenInsights"
        icon="/Images/Ad-marketing/Custom%20Alert%20Rules.svg"
        title="Intelligent Alerts"
        description="Ensure timely responses with smart, customizable alerts that prioritize critical network events."
        accordionId="featureAccordionfour"
        panelKey="D"
        items={[
          { title: 'Customizable Alert Rules', text: 'Define flexible thresholds, filters, and conditions to trigger alerts based on your network’s unique requirements.' },
          { title: 'Automated Intelligent Alerts', text: 'Alerts when application performance thresholds are crossed, helping to prevent user impact and ensure consistent reliability.' },
          { title: 'Noise Reduction & Prioritization', text: 'AI intelligently filters false alarms, minimizing alert fatigue while ensuring critical issues get immediate attention.' },
          { title: 'Multi-Channel Notifications', text: 'Receive alerts via email, SMS, Slack, or dashboards.' },
        ]}
        image="/Images/Ai-feature-ad3.svg"
        imageAlt="IT Operations"
      />
      <div className="network-section-2">
        <div className="container lu-container">
          <div className="row align-items-center">
            <div className="col-lg-7 col-md-12 col-sm-12 d-flex flex-column align-items-lg-start align-items-center text-lg-start text-center">
              <h1 className="network-title">
                {"Effortless & Risk-Free"}
              </h1>
              <p className="network-subtitle">
                {"Your IT Infrastructure, Monitored Free for "}
                <b>
                  {"30 days "}
                </b>
                Try Now!
              </p>
              <div className="network-buttons">
                <a href="#">
                  {" "}
                  <button type="button" className="btn btn-outline-primary me-2 netwok-start-your-free-1" {...{ alt: "Start your 30-Days Free Trial" }} title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
                    30-Days Free Trial
                  </button>
                  {" "}
                </a>
                {" "}
                <button type="button" className="btn btn-primary network-book-a-demo-1" title="Schedule a Demo" style={{"backgroundColor":"#0C6983"}}>
                  <BookDemoLink style={{"textDecoration":"none","color":"white"}}>
                    {" "}
                    <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" />
                    {"  Book a Scout Demo "}
                  </BookDemoLink>
                </button>
              </div>
              <div className="p-0 p-md-2  mt-0 mt-md-3">
                <p className="trial-note-network">
                  <span style={{"marginRight":"20px"}}>
                    <img src="/Images/right-green-tick.png" alt="" />
                    {" Cancel Anytime "}
                  </span>
                  {" "}
                  <span>
                    <img src="/Images/right-green-tick.png" alt="" />
                     No credit card required
                  </span>
                </p>
              </div>
            </div>
            <div className="col-lg-5 col-md-12 col-sm-12 text-center mt-lg-0">
              <img src="/Images/Ad-marketing/hook-banner-img-1.png" alt="AI Monitoring Tool" className="img-fluid hook-img" />
            </div>
          </div>
        </div>
      </div>
      <ProductFeature
        variant="Intelligent-Alerts"
        id="Dashboards1"
        icon="/Images/Ad-marketing/Ai.svg"
        title="AI-Driven Insights"
        description="Empower your enterprise with proactive decision-making and operational efficiency."
        accordionId="featureAccordionfive"
        panelKey="E"
        items={[
          { title: 'AI-Driven Insights', text: 'Unlock deep visibility into your infrastructure with AI-powered analytics. Gain actionable insights, detect trends, and optimize performance with intelligent data-driven recommendations that enhance system reliability and efficiency.' },
          { title: 'AI Chatbot Assistance', text: 'Need expert advice while monitoring? Scout’s AI-powered built-in chatbot provides instant assistance. Simply ask a question and get quick answers through dialogue I/O.' },
          { title: 'Data-Driven Decision Making', text: 'Enables analysis of historical performance data (logs & metrics) for understanding trends, challenges, & making reliable decisions.' },
          { title: 'Boost Network Performance', text: 'Scout ensures your network operates at peak efficiency with AI-driven monitoring. It detects, analyzes, and resolves network issues in real time to minimize downtime and enhance reliability.' },
        ]}
        image="/Images/Ai-feature-ad4.svg"
        imageAlt="IT Monitoring"
      />
      <ProductFeature
        variant="automated-monitoring"
        id="Dashboards"
        icon="/Images/Ad-marketing/full%20stack%20observability.svg"
        title={'Dashboards & Analytics'}
        description="Gain real-time and historical insights for informed decision-making."
        accordionId="featureAccordionSix"
        panelKey="F"
        items={[
          { title: 'Unified View', text: 'Get a single-pane view of business insights to assess network and application health effortlessly without technical complexity.' },
          { title: 'Personalized Dashboards', text: 'Customize layouts, widgets (drag & drop), and metrics to focus on the most critical network data.' },
          { title: 'Real-Time Data Visualization', text: 'Monitor live network performance with interactive graphs, charts, and heatmaps.Easily interpret complex data with interactive, intuitive charts.' },
          { title: 'Multi-Device Support', text: 'Stay informed with real-time alerts across multiple devices, ensuring quick issue resolution.' },
        ]}
        image="/Images/Ai-feature-ad5.svg"
        imageAlt="Smooth Operations"
        headerTag="div"
      />
      <div className="network-section-2">
        <div className="container lu-container">
          <div className="row align-items-center">
            <div className="col-lg-7 col-md-12 col-sm-12 d-flex flex-column align-items-lg-start align-items-center text-lg-start text-center">
              <h1 className="network-title">
                {"Step Into "}
                <b>
                  AI-Powered IT Monitoring
                </b>
              </h1>
              <p className="network-subtitle">
                {"Fully Functional for AI Monitoring Tool "}
                <b>
                  30-Days.
                </b>
                <span className="mob-net">
                  Cancel Anytime. No Credit Card Required.
                </span>
              </p>
              <div className="network-buttons">
                <a href="#">
                  {" "}
                  <button type="button" className="btn btn-outline-primary me-2 netwok-start-your-free-1" {...{ alt: "Start your 30-Days Free Trial" }} title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
                    30-Days Free Trial
                  </button>
                  {" "}
                </a>
                {" "}
                <BookDemoLink type="button" className="btn btn-primary network-book-a-demo-1" title="Schedule a Demo" style={{"backgroundColor":"#0C6983","textDecoration":"none","color":"white"}}>
                  {" "}
                  <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" />
                  {"  Book Scout Demo "}
                </BookDemoLink>
              </div>
              <div className="p-0 p-md-2  mt-0 mt-md-3">
                <p className="trial-note-network">
                  <span style={{"marginRight":"20px"}}>
                    <img src="/Images/right-green-tick.png" alt="" />
                    {"  Cancel Anytime"}
                  </span>
                  {" "}
                  <span>
                    <img src="/Images/right-green-tick.png" alt="" />
                    {"  No credit card required"}
                  </span>
                </p>
              </div>
            </div>
            <div className="col-lg-5 col-md-12 col-sm-12 text-center  mt-lg-0">
              <img src="/Images/Ad-marketing/hook-banner-img-2.png" alt="AI Monitoring Tool" className="img-fluid hook-img" />
            </div>
          </div>
        </div>
      </div>
      <WhyChooseScout />
      <LandingCaseStudies />
      <Testimonials />
      <LandingFaq />
      <LandingFooter formId="196ddee1-8df8-49e1-b0f0-4ed055c5d9b0" />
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
              <HubSpotForm portalId="46858200" formId="9dbbb9ea-e768-4693-8e76-5e2450f56604" />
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
