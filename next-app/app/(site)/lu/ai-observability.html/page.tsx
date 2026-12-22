import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import HubSpotForm from '../../../../components/forms/HubSpotForm';
import LandingCaseStudies from '../../../../components/sections/LandingCaseStudies';
import LandingFaq from '../../../../components/sections/LandingFaq';
import LandingNavbar from '../../../../components/layout/LandingNavbar';
import Testimonials from '../../../../components/sections/Testimonials';
import ProductFeature from '../../../../components/sections/ProductFeature';
import { SCRIPTS } from '../../../../lib/site-scripts';
import LandingHero from '../../../../components/sections/LandingHero';
import FeatureTabs from '../../../../components/interactive/FeatureTabs';
import LandingFooter from '../../../../components/sections/LandingFooter';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton, BookDemoLink } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'AI Monitoring Tool and AI Observability Platform to avoid critical issues ahead of time',
  description: 'AI Monitoring Tool to ensure seamless performance and system efficiency. Detect anomalies, predict failures, and gain real-time insights.',
  keywords: 'ScouIT ,scoutitai,monitoring Intelligent ',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/ai-observability.html' },
  other: { title: 'AI Monitoring Tool and AI Observability Platform to avoid critical issues ahead of time' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/ai-observability.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/lu-common.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <LandingNavbar />
      <main className="pg pg-landing" id="pg-ai-observability">
      <LandingHero
        badge="USA's Provider-Trusted #1 AI Observability Platform"
        title="AI-Powered IT Monitoring"
        highlight="Easy Setup, Intelligent Insights"
        intro="Empowering IT teams with automated monitoring for maximum efficiency."
        features={[
          'Auto-discover your entire network',
          'Automated Alerts & Root Cause Analysis',
          'AI-Driven Actionable Insights for IT Leaders',
        ]}
        image="https://www.scoutitai.com/Images/Ad-marketing/hero-full.png"
        mobileImageAlt="(RPI) Score chart"
      />
      <div className="container lu-container" id="RPI-ad">
        <div className="feature-icons-container " style={{"textAlign":"-webkit-center"}}>
          <div className="row col-lg-10 col-md-10 col-sm-12 ">
            <FeatureTabs tabs={[
              { target: 'automated-monitoring', label: 'Real-Time Monitoring', icon: '/Images/Ad-marketing/Real%20Time%20Monitoring.svg', alt: 'Real-Time Monitoring' },
              { target: 'intelligent-alerts', label: 'Automated Solutions', icon: '/Images/Ad-marketing/visualize-network.svg', alt: 'Automated Solutions' },
              { target: 'ai-Powered', label: 'Smart Alerts', icon: '/Images/Ad-marketing/Custom%20Alert%20Rules.svg' },
              { target: 'AIDrivenInsights', label: 'AI-Driven Insights', icon: '/Images/Ad-marketing/Ai.svg' },
              { target: 'Dashboards', label: 'Dashboards & Reports', icon: '/Images/Ad-marketing/full%20stack%20observability.svg' },
            ]} />
          </div>
        </div>
      </div>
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
        icon="/Images/Ad-marketing/Real%20Time%20Monitoring.svg"
        title="Automated Monitoring"
        iconGap={'\u00a0'}
        description="Optimize ITOPs performance with real-time AI monitoring and Solutions."
        accordionId="featureAccordionOne"
        panelKey="A"
        items={[
          { title: 'Real-Time Monitoring', text: "Continuously monitor your infrastructure's health and performance with AI-powered real-time insights. Detect anomalies instantly, prevent downtime, and optimize systems with instant alerts." },
          { title: '24/7 Anomaly Detection', text: 'Leverage AI-driven anomaly detection to spot issues early before the impact.Detect deviations automatically, reduce false positives, and ensure system reliability.' },
          { title: 'Automatic Root-Cause Analysis', text: 'Quickly identify the root cause of issues with AI-driven automated analysis. Reduce troubleshooting time and resolve problems faster with intelligent insights.' },
          { title: 'Reduced Operational Costs', text: 'Helps reduce operational costs by streamlining processes, improving efficiency, minimizing downtime, and enabling proactive decision-making.' },
        ]}
        image="/Images/Ai-feature-ad1.svg"
        imageAlt="Full Network Visibility"
      />
      <ProductFeature
        variant="Intelligent-Alerts"
        id="intelligent-alerts"
        icon="/Images/Ad-marketing/Visualize%20Network.svg"
        title="Automated Solutions"
        iconGap={'\u00a0'}
        description="Enhance efficiency by reducing manual effort and minimizing downtime."
        accordionId="featureAccordionTwo"
        panelKey="B"
        items={[
          { title: 'Automate Remediation', text: 'AI Assistant delivers quick solutions for issue resolution, reducing manual effort and downtime. Enhance efficiency and ensure system stability with intelligent, predictive capabilities.' },
          { title: 'Predictive Analysis', text: 'AI-driven predictive analysis uses historical data to identify trends, forecast outcomes, and enhance decision-making while tracking past incidents to improve monitoring strategies.' },
          { title: 'Rapid Troubleshooting', text: 'Quickly pinpoint root causes, reduce downtime, and accelerate resolution with automated recommendations.' },
          { title: 'Self-Learning AI Engine', text: 'Continuously refines suggestions based on past incidents.' },
        ]}
        image="/Images/Ai-feature-ad2.svg"
        imageAlt="Network Troubleshooting"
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
                {"Try "}
                <b>
                  {"30 Days "}
                </b>
                Free – AI-Powered IT Monitoring Platform!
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
                    {"  Book Scout Demo "}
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
        icon="/Images/Ad-marketing/Custom%20Alert%20Rules.svg"
        title="Intelligent Alerts"
        iconGap={'\u00a0'}
        description="Get tailored smart alerts that prioritize critical issues and reduce noise."
        accordionId="featureAccordionThree"
        panelKey="C"
        items={[
          { title: 'Automated Intelligent Alerts', text: 'Alerts when application performance thresholds are crossed, helping to prevent user impact and ensure consistent reliability.' },
          { title: 'Customizable Alert Rules', text: 'Stay ahead of issues tailored to your infrastructure. Reduce alert fatigue with intelligent notifications that prioritize critical events.' },
          { title: 'Noise Reduction & Prioritization', text: 'AI intelligently filters false alarms, minimizing alert fatigue while ensuring critical issues get immediate attention.' },
          { title: 'Multi-Channel Notifications', text: 'Receive alerts via email, SMS, Slack, or dashboards.' },
        ]}
        image="/Images/Ai-feature-ad3.svg"
        imageAlt="Custom Alert Rules"
      />
      <ProductFeature
        variant="automated-monitoring"
        id="AIDrivenInsights"
        icon="/Images/Ad-marketing/Ai.svg"
        title="AI-Driven Insights"
        iconGap={'\u00a0'}
        description="Empower your enterprise with proactive decision-making and operational efficiency"
        accordionId="featureAccordionfour"
        panelKey="D"
        items={[
          { title: 'AI-Driven Insights', text: 'Unlock deep visibility into your infrastructure with AI-powered analytics. Gain actionable insights, detect trends, and optimize performance with intelligent data-driven recommendations that enhance system reliability and efficiency.' },
          { title: 'NLP AI-Assistant', text: 'Need expert advice while monitoring? Scout’s AI-powered built-in chatbot provides instant assistance. Simply ask a question and get quick answers through dialogue I/O.' },
          { title: 'Data-Driven Decision Making', text: 'Enables analysis of historical performance data (logs & metrics) for understanding trends, challenges, & making reliable decisions.' },
          { title: 'Optimized IT Performance', text: 'Scout ensures your systems operate at peak efficiency with AI-driven monitoring. It detects, analyzes, and resolves issues to minimize downtime and maximize reliability.' },
        ]}
        image="/Images/Ai-feature-ad4.svg"
        imageAlt="Reliability Intelligence Index"
      />
      <ProductFeature
        variant="Intelligent-Alerts"
        id="Dashboards"
        icon="/Images/Ad-marketing/full%20stack%20observability.svg"
        title={'Dashboards & Analytics'}
        iconGap={'\u00a0'}
        description="Gain real-time and historical insights for informed decision-making."
        accordionId="featureAccordionfive"
        panelKey="E"
        items={[
          { title: 'Unified View', text: 'Get a single-pane view of business insights to assess network and application health effortlessly without technical complexity.' },
          { title: 'Interactive Charts', text: 'Understand complex data easily with visually intuitive, interactive charts tailored to your needs.' },
          { title: 'Customizable Widgets', text: 'Personalize dashboards with drag-and-drop widgets to highlight key metrics.' },
          { title: 'Multi-Device Support', text: 'Stay informed with real-time alerts across multiple devices, ensuring quick issue resolution.' },
        ]}
        image="/Images/Ai-feature-ad5.svg"
        imageAlt="Reliability Intelligence Index (RI²)"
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
      <section style={{"backgroundColor":"#ffffff"}} className=" py-5" id="why-choose-scouitIt">
        <div className="container lu-container highlight-section py-4">
          <h2 className="">
            Why Scout Stands Out
          </h2>
          <p className="para">
            See how Scout excels with cutting-edge features, ease of use, and seamless integrations.
          </p>
          <div className="row g-4" style={{"paddingTop":"50px"}}>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <img src="/Images/Ad-marketing/Comprehensive-Monitoring.svg" alt="" />
                </div>
                <h3>
                  Comprehensive Monitoring
                </h3>
                <p>
                  Get complete visibility across your network and applications with our all-in-one monitoring solution, ensuring you never miss critical performance data.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <img src="/Images/Ad-marketing/Advanced-Reliability-Tracking.svg" alt="" />
                </div>
                <h3>
                  Advanced Reliability Tracking
                </h3>
                <p>
                  Utilize our proprietary Reliability Intelligence Index (RI²) for precise performance measurements and trend analysis, helping you stay ahead of potential issues.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <img src="/Images/Ad-marketing/Customizable-Alerts.svg" alt="" />
                </div>
                <h3>
                  Customizable Alerts
                </h3>
                <p>
                  Tailor alert settings to your specific needs, ensuring you receive timely notifications about important events and performance anomalies.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <img src="/Images/Ad-marketing/User-Friendly-Dashboard.svg" alt="" />
                </div>
                <h3>
                  User-Friendly Dashboard
                </h3>
                <p>
                  Benefit from an intuitive, customizable dashboard that provides a real-time overview and interactive charts for easy data interpretation.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <img src="/Images/Ad-marketing/Seamless-Integrations.svg" alt="" />
                </div>
                <h3>
                  Seamless Integrations
                </h3>
                <p>
                  Integrate effortlessly with popular platforms and tools, streamlining your workflow and enhancing your monitoring capabilities.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <img src="/Images/Ad-marketing/Efficient-Application-Management.svg" alt="" />
                </div>
                <h3>
                  Efficient Application Management
                </h3>
                <p>
                  Manage and optimize your applications with features designed to track performance, allocate resources effectively, and quickly resolve issues.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LandingCaseStudies />
      <Testimonials />
      <LandingFaq />
      <LandingFooter formId="6ad2d56d-3897-4619-965b-fa289219e09c" />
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
              <HubSpotForm portalId="46858200" formId="4a369ee4-feb5-4a60-aafb-17207cb5afe2" />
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
