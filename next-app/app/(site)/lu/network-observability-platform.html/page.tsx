import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import FeatureHighlights from '../../../../components/sections/FeatureHighlights';
import HubSpotForm from '../../../../components/forms/HubSpotForm';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import ImageAccordion from '../../../../components/interactive/ImageAccordion';
import MobileCarousel from '../../../../components/interactive/MobileCarousel';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton, BookDemoLink } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Scout - Premier Network Observability Platform for Enhanced Insights',
  description: "Experience seamless network observability with Scout,a robust platform designed to enhance your IT infrastructure's visibility and performance.Discover insights that drive efficiency and reliability today!",
  keywords: 'ScouIT ,scoutitai',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/network-observability-platform.html' },
  other: { title: 'Scout -Premier Network Observability Platform for Enhanced Insights' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/marketing-ad.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/faq.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
        <div className="container">
          <a className="navbar-brand">
            {" "}
            <img src="/Images/Scout.webp" alt="Logo" className="img-fluid logo" />
            {" "}
          </a>
          <div className="d-flex d-lg-none d-md-none menubtn d-inline-block getquote-btn" data-bs-toggle="modal" data-bs-target="#scrollableModal">
            30-Days Free Trial
          </div>
          <button className="btn btn-primary d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" style={{"backgroundImage":"url('/Images/menub.svg')","backgroundSize":"cover","width":"40px","height":"40px","border":"none","backgroundColor":"transparent"}}></button>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav mb-0 d-flex align-items-center ms-auto">
              <li className="nav-item pad">
                <a className="nav-link header-a" href="#RPI-ad" title="Pricing - Scout Plans and Pricing Details">
                  Features
                </a>
              </li>
              <li className="nav-item pad">
                <a className="nav-link header-a" href="#why-choose-scouitIt" title="Pricing - Scout Plans and Pricing Details">
                  Why Scout
                </a>
              </li>
              <li className="nav-item pad">
                <a className="nav-link header-a" href="#testomonial" title="Testomonials">
                  Testimonial
                </a>
              </li>
              <li className="nav-item pad">
                <a className="nav-link header-a" href="#FAQ" title="Pricing - Scout Plans and Pricing Details">
                  FAQs
                </a>
              </li>
            </ul>
            <div className="d-flex align-items-center ms-3">
              <button type="button" className="btn btn-outline-primary me-2 start-your-free" {...{ alt: "Start your 30-Days Free Trial" }} title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
                Start Free Trial
              </button>
              {" "}
              <button type="button" className="btn book-a-demo" title="Schedule a Demo">
                <BookDemoLink style={{"textDecoration":"none","color":"white"}}>
                  {" Book a Demo  "}
                  <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" />
                  {" "}
                </BookDemoLink>
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="pg pg-landing" id="pg-network-observability-platform">
      <div className="offcanvas offcanvas-end d-lg-none" tabIndex={-1} id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasRightLabel">
            <a className="navbar-brand">
              {" "}
              <img src="/Images/ScoutIT-AI-Main-Logo.svg" alt="Logo" className="img-fluid logo" />
              {" "}
            </a>
          </h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <hr />
        <div className="offcanvas-body">
          <ul className="navbar-nav">
            <li className="nav-item pad">
              <a className="nav-link header-a" href="#RPI-ad" title="Features">
                Features
              </a>
            </li>
            <li className="nav-item pad">
              <a className="nav-link header-a" href="#why-choose-scouitIt" title="Why Scout">
                Why Scout
              </a>
            </li>
            <li className="nav-item pad">
              <a className="nav-link header-a" href="#testomonial" title="Testimonials">
                Testimonial
              </a>
            </li>
            <li className="nav-item pad">
              <a className="nav-link header-a" href="#integration" title="Integration">
                Integration
              </a>
            </li>
            <li className="nav-item pad">
              <a className="nav-link header-a" href="#FAQ" title="FAQs">
                FAQs
              </a>
            </li>
          </ul>
          <div className="d-flex flex-column mt-3">
            <button type="button" className="btn btn-outline-primary me-2 start-your-free mb-2" {...{ alt: "Start your 30-Days Free Trial" }} title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
              Start Free Trial
            </button>
            {" "}
            <button type="button" className="btn book-a-demo" title="Schedule a Demo">
              <BookDemoLink style={{"textDecoration":"none","color":"white"}}>
                {" Book a Demo  "}
                <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" />
                {" "}
              </BookDemoLink>
            </button>
          </div>
        </div>
      </div>
      <section className="banner-section">
        <div className="banner-container container">
          <div className="row">
            <div className="col-lg-7 col-md-9 col-sm-12 col-xl-7">
              <div className="banner-left">
                <h1>
                  Rapid Onboarding,
                  <br />
                  Streamlined Monitoring
                </h1>
                <p className="h1-subheading">
                  {"Get up and running fast with Scout's easy setup, and enjoy"}
                  <br />
                  simplified, effective monitoring for your network and applications.
                </p>
              </div>
              <div className="onboarding-cta">
                <button type="button" className="btn btn-outline-primary me-2 ms-0 start-your-free-1 m-2" {...{ alt: "Start your 30-Days Free Trial" }} title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
                  Start Free Trial
                </button>
                {" "}
                <button type="button" className="btn book-a-demo-1" title="Schedule a Demo">
                  <BookDemoLink style={{"textDecoration":"none","color":"white"}}>
                    {" Book a Scout Demo  "}
                    <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" />
                    {" "}
                  </BookDemoLink>
                </button>
              </div>
              <p className="trial-note">
                <img src="/Images/Ad-marketing/check-circle.svg" alt="" />
                 30-Days Free Trial 
                <img src="/Images/Ad-marketing/check-circle.svg" alt="" />
                 No credit card required
              </p>
              <div className="image-group">
                <div className="image-container">
                  <img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" alt="" className="auth-img" />
                  {" "}
                  <img src="/Images/Ad-marketing/capterra2.svg" alt="Badge 2" className="auth-img" />
                </div>
                <div className="vertical-line"></div>
                <img src="/Images/Ad-marketing/capterra3.svg" alt="Badge 3" />
              </div>
              <div className=" row">
                <div className="col-10 col-md-12 p-0">
                  <div className="banner-right-mob p-0">
                    <picture>
                      <source data-srcset="/Images/Ad-marketing/small-intro-imgae.png" />
                      <source data-srcset="/Images/Ad-marketing/small-intro-imgae.png" type="image/jpeg" />
                      <img src="/Images/Ad-marketing/small-intro-imgae.png" className="img-fluid" alt="EHR-image" />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
            <div className="banner-right p-0">
              <div className="banner-right-img">
                <picture>
                  <source data-srcset="/Images/Ad-marketing/marketing-image.png" type="image/jpeg" />
                  <img src="/Images/Ad-marketing/marketing-image.png" alt="(RPI) Score chart" />
                </picture>
                <div className="css-imgsupport">
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="Location-usecase mt-5 py-5" id="RPI-ad">
        <div className="container">
          <div className="main-adv text-center justify-content-center feature-mob-desk-img">
            <div className="ad-logo">
              <img src="/Images/Ad-marketing/RPI_ad.svg" alt="" className="img-fluid pb-2" />
            </div>
            <div className="ad-content">
              <h3>
                Reliability Path Index©
              </h3>
              <p>
                Advanced Reliability Path Index© for Accurate Performance Measurement
              </p>
            </div>
          </div>
          <ImageAccordion
            index={1}
            imageAlt="Actionable Scores"
            items={[
              { title: 'Service Reliability Scores', text: 'Provides clear and actionable scores that reflect the performance and reliability of your services, helping you understand their effectiveness.', image: '/Images/Ad-marketing/RPI-ad_db1.png', large: true },
              { title: 'Trend Analysis', text: 'Analyzes performance trends over time, providing insights into patterns and helping you proactively address reliability issues before they escalate.', image: '/Images/Ad-marketing/RPI_ad_db2_.png' },
              { title: 'Comparative Metrics', text: 'Enables you to compare service reliability across timeframes, services, or locations, identifying gaps and areas needing improvement.', image: '/Images/Ad-marketing/RPI-ad_db3.png' },
              { title: 'Historical Data', text: 'Provides historical performance data, enabling analysis of long-term trends, understanding challenges, and making data-driven decisions for future reliability.', image: '/Images/Ad-marketing/RPI-ad_db4.png' },
            ]}
          />
        </div>
      </section>
      <section className="Location-usecase mt-5" style={{"marginTop":"88px"}}>
        <div className="container">
          <div className="main-adv text-center justify-content-center feature-mob-desk-img">
            <div className="ad-logo">
              <img src="/Images/Ad-marketing/dashboard_ad.svg" alt="" className="img-fluid pb-2" />
            </div>
            <div className="ad-content">
              <h3>
                Dashboard
              </h3>
              <p>
                All-in-One Interface for Real-Time Monitoring and Insights
              </p>
            </div>
          </div>
          <ImageAccordion
            index={2}
            imageAlt="image"
            items={[
              { title: 'Unified View', text: 'Gives you a comprehensive overview of all network and application data in a single interface, making it easy to monitor everything at a glance.', image: '/Images/Ad-marketing/dashboard1.png' },
              { title: 'Customizable Widgets', text: 'Allows you to configure widgets to display the most relevant metrics, tailoring the dashboard to your specific monitoring needs', image: '/Images/Ad-marketing/dashboard2.png' },
              { title: 'Interactive Charts', text: 'Provides visual representations of data with interactive capabilities, enabling you to drill down into specific metrics for deeper analysis.', image: '/Images/Ad-marketing/dashboard3.png' },
              { title: 'Multi-Device Support', text: 'Enables swift resolution by delivering timely, detailed alerts, minimizing downtime, and ensuring applications meet service level expectations.', image: '/Images/Ad-marketing/dashboard4.png' },
            ]}
          />
        </div>
      </section>
      <section className="Location-usecase" style={{"marginTop":"88px"}}>
        <div className="container">
          <div className="main-adv text-center justify-content-center feature-mob-desk-img">
            <div className="ad-logo">
              <img src="/Images/Ad-marketing/alerts_ad.svg" alt="" className="img-fluid pb-2" />
            </div>
            <div className="ad-content">
              <h3>
                Alerts
              </h3>
              <p>
                Customized Notifications to Keep You Ahead of Critical Issues
              </p>
            </div>
          </div>
          <ImageAccordion
            index={3}
            imageAlt="image"
            items={[
              { title: 'Threshold-Based Notifications', text: 'Alerts you when application performance crosses thresholds, allowing you to address issues before they affect users and ensuring consistent reliability.', image: '/Images/Ad-marketing/alerts1.png' },
              { title: 'Custom Alert Rules', text: "Allows you to set specific conditions for alerts, ensuring you're always informed about critical network and application issues.", image: '/Images/Ad-marketing/alerts2.png' },
              { title: 'Multi-Channel Alerts', text: 'Offers flexible notification options via email, SMS, or in-app alerts, ensuring you stay informed regardless of location or device', image: '/Images/Ad-marketing/alerts3.png' },
              { title: 'Alert History', text: 'Maintains a detailed log of past alerts, allowing you to review incidents, track recurring issues, and refine your monitoring strategies', image: '/Images/Ad-marketing/alerts4.png' },
            ]}
          />
        </div>
      </section>
      <section className="Location-usecase" style={{"marginTop":"88px"}}>
        <div className="container">
          <div className="main-adv text-center justify-content-center feature-mob-desk-img">
            <div className="ad-logo">
              <img src="/Images/Ad-marketing/application-ad.svg" alt="" className="img-fluid pb-2" />
            </div>
            <div className="ad-content">
              <h3>
                Application Management
              </h3>
              <p>
                Centralized Control for Efficient Application Oversight
              </p>
            </div>
          </div>
          <ImageAccordion
            index={4}
            imageAlt="Integration Management"
            items={[
              { title: 'Simplified Integration', text: 'Enables easy integration and management of your applications within the monitoring system, reducing setup time and complexity.', image: '/Images/Ad-marketing/appmanage1.png' },
              { title: 'Centralized Control', text: 'Offers a single interface to manage all applications, simplifying administration and ensuring consistent performance monitoring.', image: '/Images/Ad-marketing/appmanage2.png' },
              { title: 'Health Monitoring', text: 'Constantly tracks the health of your applications, providing real-time insights and alerts to ensure optimal performance.', image: '/Images/Ad-marketing/appmanage3.png' },
              { title: 'Access Management', text: 'Allows you to control user access and permissions, ensuring that only authorized personnel can manage or view specific applications.', image: '/Images/Ad-marketing/appmanage4.png' },
            ]}
          />
        </div>
      </section>
      <section style={{"backgroundColor":"#E3EFF2"}} className="mt-5 py-5" id="why-choose-scouitIt">
        <div className="container highlight-section py-5">
          <h2 className="text-center">
            Why Scout Stands Out
          </h2>
          <p className="text-center para">
            See how Scout excels with cutting-edge features, ease of use, and seamless integrations.
          </p>
          <div className="row g-4 mt-5" style={{"paddingTop":"50px"}}>
            <div className="col-lg-4 col-md-6 col-sm-12">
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
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <img src="/Images/Ad-marketing/Advanced-Reliability-Tracking.svg" alt="" />
                </div>
                <h3>
                  Advanced Reliability Tracking
                </h3>
                <p>
                  Utilize our proprietary Reliability Path Index® (RPI) for precise performance measurements and trend analysis, helping you stay ahead of potential issues.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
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
            <div className="col-lg-4 col-md-6 col-sm-12">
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
            <div className="col-lg-4 col-md-6 col-sm-12">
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
            <div className="col-lg-4 col-md-6 col-sm-12">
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
      <section className="testimonial-section py-5" id="testomonial">
        <div className="container py-5">
          <h2 className="text-center pb-3 testo-ad" style={{"color":"#0C6983"}}>
            Testimonial
          </h2>
          <p className="text-center para mb-5">
            Discover what customers are saying about Scout
          </p>
          <MobileCarousel id="testimonialCarousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="testimonial-card">
                  <div className="testimonial-content">
                    <h5 className="testimonial-nametestimonial-avatar">
                      IT Application Analyst , NRC
                    </h5>
                    <p className="testimonial-text">
                      Unique to Scout, our proprietary Reliability Path Index
                      <sup>
                        ©
                      </sup>
                      {" shows you both the real-time and historical resilience of your business services, providing you the metrics to make decisions, triage adjustments, and quality improvements over time."}
                    </p>
                    <div className="star-rating">
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <span style={{"color":"rgb(83, 81, 81)"}}>
                         5/5
                      </span>
                      {" "}
                    </div>
                    <p></p>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="testimonial-card">
                  <div className="testimonial-content">
                    <h5 className="testimonial-nametestimonial-avatar">
                      IT Ops Manager-CFS
                    </h5>
                    <p className="testimonial-text">
                      What initially struck me is that the formula driving RPI(c) is surprisingly simple but highly accurate. I am mad at myself for not coming up with it, but now it is our continuous improvement standard
                    </p>
                    <div className="star-rating">
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <span style={{"color":"rgb(83, 81, 81)"}}>
                         5/5
                      </span>
                      {" "}
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="testimonial-card">
                  <div className="testimonial-content">
                    <h5 className="testimonial-nametestimonial-avatar">
                      CIO - Fortune 100 Pharma
                    </h5>
                    <p className="testimonial-text">
                      What initially struck me is that the formula driving RPI(c) is surprisingly simple but highly accurate. I am mad at myself for not coming up with it, but now it is our continuous improvement standard
                    </p>
                    <div className="star-rating">
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <i className="fas fa-star"></i>
                      {" "}
                      <span style={{"color":"rgb(83, 81, 81)"}}>
                         5/5
                      </span>
                      {" "}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
              <span className="visually-hidden">
                Previous
              </span>
            </button>
            {" "}
            <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
              <span className="visually-hidden">
                Next
              </span>
            </button>
          </MobileCarousel>
          <div className="row d-none d-md-flex" style={{"paddingTop":"50px"}}>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <h5 className="testimonial-name">
                    IT Application Analyst, National Retail Chain
                  </h5>
                  <p className="testimonial-text">
                    Unique to Scout, our proprietary Reliability Path Index
                    <sup>
                      ©
                    </sup>
                    {" shows you both the real-time and historical resilience of your business services, providing you the metrics to make decisions, triage adjustments, and quality improvements over time."}
                  </p>
                  <p></p>
                  <div className="star-rating">
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <span style={{"color":"rgb(83, 81, 81)"}}>
                       5/5
                    </span>
                    {" "}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <h5 className="testimonial-name">
                    IT Ops Manager - Canadian Financial Services
                  </h5>
                  <p className="testimonial-text">
                    We switched to the RPI(c) score to improve customer experience. Within a month, we found a key issue causing 50% of our problems. A simple change improved our daily score by 5 points. Now, we’re rolling out RPI(c) to our top 5 applications.
                  </p>
                  <p></p>
                  <div className="star-rating">
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <span style={{"color":"rgb(83, 81, 81)"}}>
                       5/5
                    </span>
                    {" "}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <h5 className="testimonial-name">
                    CIO - Fortune 100 Pharma
                  </h5>
                  <p className="testimonial-text">
                    What initially struck me is that the formula driving RPI(c) is surprisingly simple but highly accurate. I am mad at myself for not coming up with it, but now it is our continuous improvement standard
                  </p>
                  <p></p>
                  <div className="star-rating">
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <i className="fas fa-star"></i>
                    {" "}
                    <span style={{"color":"rgb(83, 81, 81)"}}>
                       5/5
                    </span>
                    {" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="FAQ" className="pt-5">
        <div className="faq-section faq">
          <div className="faq-title text-center mb-5">
            <h3 className="fqa-h">
              FAQs
            </h3>
          </div>
          <div className="container">
            <div className="accordion accordion-new" id="accordionExample">
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
                    <span className="faq-span bbbbb">
                      What does the red and green status on my dashboard indicate?
                    </span>
                  </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      The red color indicates that the respective application or location is not active and on the contrary green color indicates that the respective application or location is active.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    <span className="faq-span">
                      {"How long will it take me to start monitoring with Scout? "}
                      <span>
                        {" "}
                      </span>
                    </span>
                  </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      After implementation, you can easily add the application you want to monitor and in about five minutes you would be able to monitor the performance of the application.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    <span className="faq-span">
                      What do the numbers mean on the status dashboard?
                      <span>
                        {" "}
                      </span>
                    </span>
                  </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      The numbers of the left side indicated the data loss percentage and the right side indicate the latency. These are used as the major KPIs of performance indicators.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                    <span className="faq-span">
                      What is the ‘Reliability Score’ on the dashboard?
                      <span>
                        {" "}
                      </span>
                    </span>
                  </button>
                </h2>
                <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      ScoutI-AI uses proprietary scoring formulas based on industries we have worked with. The reliability for any given service is calculated in real time to show how resilient that service is to experience.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                    <span className="faq-span">
                      {"Can I put the Scout dashboards up in all of our support centers without paying extra? "}
                      <span>
                        {" "}
                      </span>
                    </span>
                  </button>
                </h2>
                <div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      {"Yes, according to your ‘number of users’ agreement with A&I."}
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                    <span className="faq-span">
                      Can I add my own monitoring data from our tools to the Scout dashboards?
                      <span>
                        {" "}
                      </span>
                    </span>
                  </button>
                </h2>
                <div id="collapseSix" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      Scout’s enterprise pack has upgrades that allow users to integrate their own monitoring data and even include it to calculate the reliability score.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
                    <span className="faq-span">
                      Is Scout just synthetically monitoring websites?
                      <span>
                        {" "}
                      </span>
                    </span>
                  </button>
                </h2>
                <div id="collapseSeven" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      Unlike traditional synthetic monitors, Scout uses both active and passive network monitoring to create synthetic traffic for any given service path. Therefore, Scout can marry network performance with application performance in real-time.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">
                    <span className="faq-span">
                      {"How are the alerts configured? "}
                      <span>
                        {" "}
                      </span>
                    </span>
                  </button>
                </h2>
                <div id="collapseEight" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      You can configure alerts by creating Alert Global Policy. Alert can be set on monitoring type Data Loss, Data J itter, and Latency. Set caution and danger threshold for monitoring types. When threshold matched, triggered alerts can be seen on the Manage Alert screen.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseNine" aria-expanded="false" aria-controls="collapseNine">
                    <span className="faq-span">
                      {"Can Scout monitor through a VPN? "}
                      <span>
                        {" "}
                      </span>
                    </span>
                  </button>
                </h2>
                <div id="collapseNine" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      Yes, since Scout utilizes synthetic monitoring, it can follow a network just like your users do.
                    </p>
                  </div>
                </div>
              </div>
              <div className="accordion-item accordion-item-new">
                <h2 className="accordion-header">
                  <button className="accordion-button accordion-button-new collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTen" aria-expanded="false" aria-controls="collapseTen">
                    <span className="faq-span">
                      How can Scout see into and monitor networks outside of my control?
                      <span>
                        {" "}
                      </span>
                    </span>
                  </button>
                </h2>
                <div id="collapseTen" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body accordion-body-new">
                    <p>
                      Scout uses a synthetic or active monitoring approach rather than a legacy monitoring SNMP approach. This allows Scout to provide performance visibility into any network or web application that your users can reach.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="network-section">
        <h1 className="network-title">
          Simplify your Network Monitoring with Scout
        </h1>
        <p className="network-subtitle">
          Affordable cloud intelligence at your fingertips
        </p>
        <div className="network-buttons">
          <a href="#">
            {" "}
            <button type="button" className="btn btn-outline-primary me-2 start-your-free-1" {...{ alt: "Start your 30-Days Free Trial" }} title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
              30-Days Free Trial
            </button>
          </a>
          {" "}
          <button type="button" className="btn btn-primary book-a-demo-1" title="Schedule a Demo">
            <BookDemoLink style={{"textDecoration":"none","color":"white"}}>
              {"Book a Scout Demo  "}
              <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" />
            </BookDemoLink>
          </button>
        </div>
      </div>
      <FeatureHighlights />
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Scout Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <div className="modal fade" id="scrollableModal" tabIndex={-1} aria-labelledby="scrollableModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="technology_form">
              <div className="form_header text-center">
                <img className="img-reponsive medarchLogo img-fluid mb-3" width="200" height="70" src="/Images/Scout.webp" alt="eCareMD Technologies" itemProp="logo" title="eCareMD Technologies" />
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
              <HubSpotForm region="na1" portalId="46858200" formId="28c58b91-7889-4a41-80df-82256958f67e" />
              <div className="box-logos mt-3">
                <div className="row justify-content-center align-items-center">
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    <img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" className="img-fluid" alt="gdpr logo" />
                  </div>
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    <img src="/Images/Ad-marketing/capterra2.svg" className="img-fluid" alt="hippa logo" />
                  </div>
                </div>
                <div className="cta-tag mt-3">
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
