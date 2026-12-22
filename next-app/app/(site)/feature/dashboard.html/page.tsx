import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import LatestInsights from '../../../../components/sections/LatestInsights';
import SiteFooter from '../../../../components/site/SiteFooter';
import FaqSection from '../../../../components/sections/FaqSection';
import SuccessCta from '../../../../components/sections/SuccessCta';
import { SCRIPTS } from '../../../../lib/site-scripts';
import CarouselDots from '../../../../components/interactive/CarouselDots';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Central Monitoring for Real-Time Insights | Scout',
  description: 'Monitor network and application performance in real time with Scout Dashboard. Detect, analyze, and resolve issues faster with intelligent AI insights.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/feature/dashboard.html' },
  other: { title: 'Central Monitoring for Real-Time Insights | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/featurescss/dash-feature-details.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-dashboard">
      <div className="dash-dark-wrap">
        <section className="dashboard-hero-section">
          <div className="container py-0 py-4 py-md-3 py-lg-5">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12 dashboard-hero-left">
                <div className="dashboard-hero-badge">
                  <i className="fa-solid fa-desktop dashboard-badge-icon"></i>
                  {" "}
                  <span className="dashboard-badge-text">
                    Premium Feature
                  </span>
                </div>
                <h1 className="dashboard-hero-title">
                  {"Central Monitoring & Insights"}
                </h1>
                <p className="dashboard-hero-description">
                  Unified dashboard for complete network insight and infrastructure metrics. Monitor everything from a single pane of glass with real-time visibility across your entire stack.
                </p>
              </div>
              <div className="col-lg-6 col-md-12 dashboard-hero-right">
                <div className="dashboard-preview-wrapper">
                  <div className="dashboard-laptop-frame">
                    <img src="/Images/AI-feature/Dashborad.png" alt="Central Monitoring Dashboard" className="img-fluid dashboard-screenshot" title="Central Monitoring Dashboard" fetchPriority="high" loading="eager" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="dashboard-features-section">
          <div className="container">
            <div className="dashboard-features-header">
              <h2 className="dashboard-features-title">
                Everything You Need in One Dashboard
              </h2>
              <p className="dashboard-features-subtitle">
                Centralize all your monitoring data with intelligent insights that drive action
              </p>
            </div>
            <div className="row g-4">
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div className="dashboard-feature-card diagonal-border">
                  <div className="dashboard-feature-icon-wrapper diagonal-border">
                    <i className="fa-solid fa-folder-open dashboard-feature-icon"></i>
                  </div>
                  <h3 className="dashboard-feature-title">
                    Crew Dashboard
                  </h3>
                  <p className="dashboard-feature-description">
                    {"Ensure a unified system view of your network's overall health and up-to-date IP spaces that visualize the number of devices per network, IPv4 used, IPv6 used, VLAN count, etc."}
                  </p>
                  <ul className="dashboard-feature-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Real-time network topology
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        IP space utilization tracking
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        VLAN management overview
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div className="dashboard-feature-card diagonal-border">
                  <div className="dashboard-feature-icon-wrapper diagonal-border">
                    <i className="fa-solid fa-chart-line dashboard-feature-icon"></i>
                  </div>
                  <h3 className="dashboard-feature-title">
                    Monitoring Status
                  </h3>
                  <p className="dashboard-feature-description">
                    {"Track system metrics in real-time across your agency. Effortlessly view your team's performance for a specific network with the help of the device pie chart."}
                  </p>
                  <ul className="dashboard-feature-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Device health monitoring
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Performance metrics visualization
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Team productivity analytics
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div className="dashboard-feature-card diagonal-border">
                  <div className="dashboard-feature-icon-wrapper diagonal-border">
                    <i className="fa-solid fa-chart-bar dashboard-feature-icon"></i>
                  </div>
                  <h3 className="dashboard-feature-title">
                    Observability Dashboard
                  </h3>
                  <p className="dashboard-feature-description">
                    {"Get a bird's-eye view of all your networks' current issues and dependencies ensuring that every failure has an impact on only one component."}
                  </p>
                  <ul className="dashboard-feature-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Dependency mapping
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Impact analysis
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Issue prioritization
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="dashboard-details-section">
          <div className="container">
            <div className="dashboard-details-header">
              <h2 className="dashboard-details-main-title">
                Powerful Dashboards, Infinite Possibilities
              </h2>
              <p className="dashboard-details-main-description">
                {"Every dashboard is customizable to your team's specific needs and workflows"}
              </p>
            </div>
            <div className="dashboard-details-item">
              <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 dashboard-details-content">
                  <div className="dashboard-details-badge">
                    <span>
                      Crew Dashboard
                    </span>
                  </div>
                  <h2 className="dashboard-details-title">
                    Complete Network Overview at a Glance
                  </h2>
                  <p className="dashboard-details-description">
                    Monitor your entire network infrastructure from a single dashboard. Track IPv4/IPv6 utilization, device distribution, VLAN counts, and network health metrics in real-time.
                  </p>
                  <ul className="dashboard-details-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Network Topology Visualization - Interactive maps showing all network segments and connections
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        IP Space Management - Track IPv4 and IPv6 address allocation across all subnets
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Device Distribution Analytics - Understand device types and their distribution across networks
                      </span>
                    </li>
                  </ul>
                  <a href="/feature/dashboard.html" className="dashboard-details-cta">
                    {" Explore Crew Dashboard "}
                    <i className="fa-solid fa-arrow-right"></i>
                    {" "}
                  </a>
                </div>
                <div className="col-lg-6 col-md-12 dashboard-details-image">
                  <div className="dashboard-details-preview">
                    <img src="/Images/AI-feature/Dashborad.png" alt="Core Dashboard" className="img-fluid" title="Core Dashboard" />
                  </div>
                </div>
              </div>
            </div>
            <div className="dashboard-details-item dashboard-details-reverse">
              <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 dashboard-details-image order-lg-1 order-md-2">
                  <div className="dashboard-details-preview">
                    <img src="/Images/Usecases-feature/feature/dashboard/Monitoring%20Stats.png" alt="Monitoring Stats" className="img-fluid" title="Monitoring Stats" />
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 dashboard-details-content order-lg-2 order-md-1">
                  <div className="dashboard-details-badge">
                    <span>
                      Monitoring Status
                    </span>
                  </div>
                  <h2 className="dashboard-details-title">
                    Real-Time Performance Tracking
                  </h2>
                  <p className="dashboard-details-description">
                    Monitor device health, performance metrics, and team productivity in real-time. Get instant alerts when issues arise and track resolution progress.
                  </p>
                  <ul className="dashboard-details-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Device Health Indicators - Color-coded status for immediate issue identification
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Performance Metrics - CPU, memory, bandwidth, and custom KPIs tracking
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Team Analytics - Track response times and resolution effectiveness
                      </span>
                    </li>
                  </ul>
                  <a href="/feature/dashboard.html" className="dashboard-details-cta">
                    {" See Monitoring in Action "}
                    <i className="fa-solid fa-arrow-right"></i>
                    {" "}
                  </a>
                </div>
              </div>
            </div>
            <div className="dashboard-details-item">
              <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 dashboard-details-content">
                  <div className="dashboard-details-badge">
                    <span>
                      Observability Dashboard
                    </span>
                  </div>
                  <h2 className="dashboard-details-title">
                    Deep Visibility into Dependencies
                  </h2>
                  <p className="dashboard-details-description">
                    Understand how your systems interact and identify cascade failures before they impact users. Get comprehensive dependency mapping and impact analysis.
                  </p>
                  <ul className="dashboard-details-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Service Dependency Maps - Visualize how services and components depend on each other
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Failure Impact Analysis - Predict the blast radius of potential failures
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Issue Correlation - Automatically link related incidents and problems
                      </span>
                    </li>
                  </ul>
                  <a href="/feature/dashboard.html" className="dashboard-details-cta">
                    {" Discover Observability "}
                    <i className="fa-solid fa-arrow-right"></i>
                    {" "}
                  </a>
                </div>
                <div className="col-lg-6 col-md-12 dashboard-details-image">
                  <div className="dashboard-details-preview">
                    <img src="/Images/AI-feature/rpi-dashborad.png" alt="Observability Dashboard" className="img-fluid" title="Observability Dashboard" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="customer-success-section">
        <div className="container">
          <div className="success-section-header">
            <h2 className="success-section-title">
              Customer
              <br />
              success stories
            </h2>
            <p className="success-section-description">
              See how leading companies are using Scout to prevent outages, reduce MTTR, and deliver exceptional reliability.
            </p>
          </div>
          <div className="success-carousel-wrapper">
            <div id="successCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="5000">
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <div className="success-story-card">
                    <span className="success-role-badge">
                      CTO
                    </span>
                    <h3 className="success-quote">
                      {"\"The ROI was clear within weeks. Scout pays for itself by preventing just one major incident per quarter.\""}
                    </h3>
                    <p className="success-attribution">
                      Maria S. - CTO, Leading Financial Services Organization
                    </p>
                    <div className="success-cs-row">
                      <div className="success-cs-col">
                        <div className="success-section-label">
                        CHALLENGE
                        </div>
                        <p className="success-section-text">
                        Required 99.99% uptime SLA with complex AWS infrastructure and compliance requirements.
                        </p>
                      </div>
                      <div className="success-cs-divider"></div>
                      <div className="success-cs-col">
                        <div className="success-section-label">
                        SOLUTION
                        </div>
                        <p className="success-section-text">
                        {"Deployed Scout's AWS-qualified monitoring with automated incident response workflows."}
                        </p>
                      </div>
                    </div>
                    <hr className="success-hr" />
                    <div className="success-results-row">
                      <div className="success-section-label">
                        RESULTS
                      </div>
                      <div className="success-metrics-grid">
                        <div className="success-metric-box">
                        <div className="success-metric-value">
                        99.997%
                        </div>
                        <div className="success-metric-label">
                        Uptime maintained
                        </div>
                        </div>
                        <div className="success-metric-box">
                        <div className="success-metric-value">
                        $2.4M
                        </div>
                        <div className="success-metric-label">
                        Annual cost savings
                        </div>
                        </div>
                        <div className="success-metric-box">
                        <div className="success-metric-value">
                        100%
                        </div>
                        <div className="success-metric-label">
                        Compliance audit pass rate
                        </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="success-story-card">
                    <span className="success-role-badge">
                      VP OF ENGINEERING
                    </span>
                    <h3 className="success-quote">
                      {"\"Scout's AI capabilities transformed how we monitor our infrastructure. We catch issues before they impact customers.\""}
                    </h3>
                    <p className="success-attribution">
                      James C. - VP of Engineering, Enterprise Technology Provider
                    </p>
                    <div className="success-cs-row">
                      <div className="success-cs-col">
                        <div className="success-section-label">
                        CHALLENGE
                        </div>
                        <p className="success-section-text">
                        Managing multi-cloud infrastructure across AWS, Azure, and GCP with limited visibility into performance bottlenecks.
                        </p>
                      </div>
                      <div className="success-cs-divider"></div>
                      <div className="success-cs-col">
                        <div className="success-section-label">
                        SOLUTION
                        </div>
                        <p className="success-section-text">
                        {"Implemented Scout's unified observability platform with AI-powered root cause analysis and predictive alerts."}
                        </p>
                      </div>
                    </div>
                    <hr className="success-hr" />
                    <div className="success-results-row">
                      <div className="success-section-label">
                        RESULTS
                      </div>
                      <div className="success-metrics-grid">
                        <div className="success-metric-box">
                        <div className="success-metric-value">
                        75%
                        </div>
                        <div className="success-metric-label">
                        Reduction in MTTR
                        </div>
                        </div>
                        <div className="success-metric-box">
                        <div className="success-metric-value">
                        $1.8M
                        </div>
                        <div className="success-metric-label">
                        Annual cost savings
                        </div>
                        </div>
                        <div className="success-metric-box">
                        <div className="success-metric-value">
                        50%
                        </div>
                        <div className="success-metric-label">
                        Fewer false alerts
                        </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="success-story-card">
                    <span className="success-role-badge">
                      HEAD OF DEVOPS
                    </span>
                    <h3 className="success-quote">
                      {"\"During Black Friday, Scout prevented three potential outages that would have cost us millions. It's our secret weapon.\""}
                    </h3>
                    <p className="success-attribution">
                      Sarah J. - Head of DevOps, Global Retail Brand
                    </p>
                    <div className="success-cs-row">
                      <div className="success-cs-col">
                        <div className="success-section-label">
                        CHALLENGE
                        </div>
                        <p className="success-section-text">
                        Critical e-commerce platform experiencing frequent outages during peak shopping seasons, impacting revenue.
                        </p>
                      </div>
                      <div className="success-cs-divider"></div>
                      <div className="success-cs-col">
                        <div className="success-section-label">
                        SOLUTION
                        </div>
                        <p className="success-section-text">
                        {"Deployed Scout's real-time monitoring with automated scaling recommendations and proactive incident prevention."}
                        </p>
                      </div>
                    </div>
                    <hr className="success-hr" />
                    <div className="success-results-row">
                      <div className="success-section-label">
                        RESULTS
                      </div>
                      <div className="success-metrics-grid">
                        <div className="success-metric-box">
                        <div className="success-metric-value">
                        99.95%
                        </div>
                        <div className="success-metric-label">
                        Uptime during Black Friday
                        </div>
                        </div>
                        <div className="success-metric-box">
                        <div className="success-metric-value">
                        $5.2M
                        </div>
                        <div className="success-metric-label">
                        Revenue protected
                        </div>
                        </div>
                        <div className="success-metric-box">
                        <div className="success-metric-value">
                        90%
                        </div>
                        <div className="success-metric-label">
                        Faster incident response
                        </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="success-bottom-nav">
              <div className="success-nav-arrows">
                <button className="success-nav-btn" type="button" data-bs-target="#successCarousel" data-bs-slide="prev" aria-label="Previous">
                  <i className="fas fa-arrow-left"></i>
                </button>
                {" "}
                <button className="success-nav-btn" type="button" data-bs-target="#successCarousel" data-bs-slide="next" aria-label="Next">
                  <i className="fas fa-arrow-right"></i>
                </button>
              </div>
              <CarouselDots carousel="successCarousel" count={3} initial={0} />
              <a href="/Case-Studies.html" className="success-read-btn">
                {"Read full case study "}
                <i className="fas fa-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
      <SuccessCta
        description="Join hundreds of companies reducing downtime and improving reliability with Scout."
      />
      <FaqSection
        description="Get answers to common questions about Scout and our network monitoring platform."
        items={[
          { question: 'What makes Scout different from other monitoring platforms?', answer: "Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Intelligence Index (RI²) in a single dashboard. Our AI doesn't just alert you—it predicts issues before they happen and recommends fixes." },
          { question: 'How does Scout intelligence work?', answer: "Scout uses advanced machine learning algorithms to analyze patterns in your infrastructure data. It learns from historical incidents, identifies anomalies, and predicts potential issues before they impact your services. The AI continuously improves its accuracy by learning from your environment's unique characteristics." },
          { question: 'How do I get started with Scout', answer: "Getting started is simple. Schedule a free RI² assessment with our team, and we'll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools." },
          { question: 'Do I need to replace my existing monitoring tools?', answer: 'No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.' },
          { question: 'How much can I actually save with Scout', answer: 'Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.' },
          { question: 'Is my data secure?', answer: "Absolutely. Security is our top priority. Scout uses enterprise-grade encryption for data in transit and at rest. We're SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information." },
          { question: 'Can I use Scout for compliance and SLA reporting?', answer: 'Yes, Scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Intelligence Index (RI²) gives you a single metric to track service reliability across all your infrastructure.' },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"FAQPage\",\n  \"mainEntity\": [\n    {\n      \"@type\": \"Question\",\n      \"name\": \"What makes Scout different from other monitoring platforms?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Intelligence Index (RI²) in a single dashboard. Our AI doesn't just alert you—it predicts issues before they happen and recommends fixes.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How does Scout intelligence work?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Scout uses advanced machine learning algorithms to analyze patterns in your infrastructure data. It learns from historical incidents, identifies anomalies, and predicts potential issues before they impact your services. The AI continuously improves its accuracy by learning from your environment's unique characteristics.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How do I get started with Scout\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Getting started is simple. Schedule a free RI² assessment with our team, and we'll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Do I need to replace my existing monitoring tools?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How much can I actually save with Scout\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Is my data secure?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Absolutely. Security is our top priority. Scout uses enterprise-grade encryption for data in transit and at rest. We're SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Can I use Scout for compliance and SLA reporting?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Yes, Scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Intelligence Index (RI²) gives you a single metric to track service reliability across all your infrastructure.\"\n      }\n    }\n  ]\n}\n" }} />
      <LatestInsights />
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
