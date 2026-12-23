import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import HubSpotForm from '../../../../components/forms/HubSpotForm';
import LandingCaseStudies from '../../../../components/sections/LandingCaseStudies';
import LandingFaq from '../../../../components/sections/LandingFaq';
import LandingNavbar from '../../../../components/layout/LandingNavbar';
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
import FeatureTabs from '../../../../components/interactive/FeatureTabs';
import TrialBanner from '../../../../components/sections/TrialBanner';

export const metadata: Metadata = {
  title: 'AI Driven Application Monitoring and Observability Platform',
  description: 'Tool Provides Real-Time Monitoring, Analysis, and Optimisation of Application’s Performance. Helps Boosting Customer Experience by Prompt Issue Resolution',
  keywords: 'ScouIT ,scoutitai,monitoring Intelligent ',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/Application-Monitoring-Platform.html' },
  other: { title: 'AI Driven Application Monitoring and Observability Platform' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/Application-Monitoring-Platform.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/lu-common.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <LandingNavbar />
      <main className="pg pg-landing" id="pg-Application-Monitoring-Platform">
      <LandingHero
        badge="USA's Provider-Trusted #1 Apps Observability Tool"
        title="AI-Powered Application Monitoring"
        highlight="Easy Setup, Intelligent Insights"
        intro="24/7 visibility into your health and performance of your Applications."
        features={[
          'End-to-End App Visibility',
          'Automated Alerts & Root Cause Analysis',
          'Unified App Health Dashboard',
        ]}
      />
      <div className="container lu-container" id="RPI-ad">
        <div className="feature-icons-container " style={{"textAlign":"-webkit-center"}}>
          <div className="row col-lg-10 col-md-10 col-sm-12 ">
            <FeatureTabs tabs={[
              { target: 'automated-monitoring', label: 'Quick Onboarding', icon: '/Images/Ad-marketing/Quik-onboard.svg', alt: 'Network Visibility' },
              { target: 'intelligent-alerts', label: 'Visualize App Stack', icon: '/Images/Ad-marketing/visualize-network.svg' },
              { target: 'ai-Powered', label: 'Real-Time Monitoring', icon: '/Images/Ad-marketing/Real%20Time%20Monitoring.svg' },
              { target: 'AIDrivenInsights', label: 'Alerts & Notifications', icon: '/Images/Ad-marketing/Custom%20Alert%20Rules.svg' },
              { target: 'Dashboards1', label: 'AI-Driven Insights', icon: '/Images/Ad-marketing/Ai.svg' },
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
                Optimize Application Performance with Real-Time Monitoring
              </span>
            </h2>
            <p className="pb-2 pt-2 ad-main-desp">
              Monitor Performance • Trace Requests • Detect Anomalies • Resolve Instantly • Scale Seamlessly
            </p>
          </div>
        </div>
      </div>
      <ProductFeature
        variant="automated-monitoring"
        id="automated-monitoring"
        icon="/Images/Ad-marketing/Quik-onboard.svg"
        title="Quick Onboarding"
        description={"Get Started Fast With Scout's Easy & Simplified Setup."}
        accordionId="featureAccordionOne"
        panelKey="A"
        items={[
          { title: 'Simplified Integration', text: 'Enables easy integration and management of your applications and third party services reducing setup time and complexity.' },
          { title: 'Proactive App Health Monitoring', text: 'Check health, performance, uptime and connectivity state of SaaS apps, cloud services & other resources the network is reliant on.' },
          { title: 'Centralized Control', text: 'A unified perspective on the structure of applications, distributed end-to-end tracing, and performance evaluation.' },
          { title: 'Access Management', text: 'Controls user access, ensuring that only authorized users can manage particular applications.' },
        ]}
        image="/Images/Ai-feature-ad.svg"
        imageAlt="Network Monitoring"
      />
      <ProductFeature
        variant="Intelligent-Alerts"
        id="intelligent-alerts"
        icon="/Images/Ad-marketing/Visualize%20Network.svg"
        title="Visualize Application Stack"
        iconGap={' \u00a0'}
        description="Achieve Full Visibility With Scout, Which Addresses Performance Problems and Reduces Mean-Time-To-Repair."
        accordionId="featureAccordionTwo"
        panelKey="B"
        items={[
          { title: 'Assess Application health', text: 'Quickly evaluate business KPIs, critical metrics, dependencies, and problems using alerts and error tracking tools.' },
          { title: 'End-To-End Distributed Tracing', text: 'Launch in minutes and visualize traces of your data immediately, with full authority over collection, retention, and costs.' },
          { title: 'Full Stack Observability', text: 'Get complete visibility in just a few minutes by using integrations, and enhance them with custom metrics tailored to your needs.' },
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
        title="Real-Time Application Monitoring"
        description="End to-End Application AI Observability, Troubleshooting, Simplified"
        accordionId="featureAccordionThree"
        panelKey="C"
        items={[
          { title: 'Real-Time App Monitoring', text: 'Continuously monitor app’s health, app activity, optimize its performance, and detect problems early to protect customer experience and operational efficiency.' },
          { title: 'Automated Root-Cause Analysis', text: 'Review millions of metrics, events, and relationships instantly in your system to discover the underlying reasons for app issues.' },
          { title: 'Automated Observability Feature', text: 'Utilize distributed tracing to clarify complexity by mapping the journey of any service request.' },
          { title: 'Rapid Troubleshooting', text: 'Explore application map visuals to quickly find and analyze issues for quicker solutions.' },
        ]}
        image="/Images/Ai-feature-ad1.svg"
        imageAlt="Observability Platform"
      />
      <ProductFeature
        variant="automated-monitoring"
        id="AIDrivenInsights"
        icon="/Images/Ad-marketing/Custom%20Alert%20Rules.svg"
        title={'Alerts & Notifications'}
        description="Customized Notifications to Keep You Ahead of Critical Issues"
        accordionId="featureAccordionfour"
        panelKey="D"
        items={[
          { title: 'Thresholds & Warnings', text: 'Alerts when application performance thresholds are crossed, helping to prevent user impact and ensure consistent reliability.' },
          { title: 'Multi-Channel Alerts', text: 'Stay informed with email, SMS, and in-app alerts, no matter where you are regardless location or device.' },
          { title: 'Alert History', text: 'Track incidents and recurring issues with a detailed log to improve monitoring strategies.' },
          { title: 'Distributed Networks', text: 'Ensure seamless operations with instant alerts across multi-site networks.' },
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
          { title: 'Reliablility Path Index RPI©', text: 'Index Provides service performance and effectiveness with clear, actionable reliability metrics.' },
          { title: 'Root-Cause Analysis of Error', text: 'Enhance the speed of investigations with intelligent links and pinpoint the root problem through root cause analysis.' },
          { title: 'Comparative Metrics', text: 'Evaluate reliability across timeframes, services, or locations to identify improvement areas.' },
          { title: 'Data-Driven Decision Making', text: 'Enables analysis of historical performance data for understanding trends, challenges, & making reliable decisions.' },
        ]}
        image="/Images/Ai-feature-ad4.svg"
        imageAlt="Performance Monitoring"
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
          { title: 'One Unified View for all', text: 'A single-pane view of business insights helps leaders assess network and application health without technical complexity.' },
          { title: 'Customizable Widgets', text: 'Tailor your dashboard templates with ease using drag-and-drop widgets to focus on the key metrics for your monitoring needs.' },
          { title: 'Interactive Charts', text: 'Enables personalization of dashboards, views, and charts to suit your preferences.' },
          { title: 'Multi-Device Support', text: 'Enables quick resolution with timely alerts, reducing downtime and meeting service level expectations.' },
        ]}
        image="/Images/Ai-feature-ad5.svg"
        imageAlt="Smooth IT Operations"
        headerTag="div"
      />
      <TrialBanner title={<>Step Into <span>AI-Powered</span> IT Monitoring</>} lead={<>Fully functional for <b>30-Days.</b></>} />
      <WhyChooseScout />
      <LandingCaseStudies />
      <Testimonials />
      <LandingFaq />
      <LandingFooter formId="c9db6362-6cb5-448a-bc51-d74f235513ec" />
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
              <HubSpotForm portalId="46858200" formId="6a9feb7b-327a-4677-94c7-5334356540b3" />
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
