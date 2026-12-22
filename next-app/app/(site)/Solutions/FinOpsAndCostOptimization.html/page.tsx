import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import CustomerSuccess from '../../../../components/sections/CustomerSuccess';
import LatestInsights from '../../../../components/sections/LatestInsights';
import SiteFooter from '../../../../components/site/SiteFooter';
import SuccessCta from '../../../../components/sections/SuccessCta';
import FaqSection from '../../../../components/sections/FaqSection';
import { SCRIPTS } from '../../../../lib/site-scripts';
import SolutionTestimonials from '../../../../components/sections/SolutionTestimonials';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'FinOps And Cost Optimization | scout',
  description: "Optimize cloud costs with Scout's FinOps intelligence. Identify waste, right-size resources, and boost cost efficiency without sacrificing reliability.",
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Solutions/FinOpsAndCostOptimization.html' },
  openGraph: {
    images: { url: 'https://www.scoutagentics.com/Images/Usecases-feature/feature/RPI/Reliability Path Index1.png' },
  },
  other: { title: 'FinOps And Cost Optimization | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/solutioncss/FinOpsAndCostOptimization.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-FinOpsAndCostOptimization">
      <div className="finops-dark-wrap">
        <section className="finops-hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12 finops-hero-left">
                <div className="finops-hero-badge">
                  <i className="fas fa-chart-line" aria-hidden="true"></i>
                  {" "}
                  <span className="finops-badge-text">
                    Industry Solution
                  </span>
                </div>
                <h1 className="finops-hero-title">
                  {"FinOps & Cost Optimization"}
                </h1>
                <p className="finops-hero-description">
                  Balance reliability with cloud cost efficiency. Optimize spending across AWS, Azure, and GCP while maintaining performance and reducing waste by up to 40%.
                </p>
                <ul className="finops-hero-features">
                  <li>
                    <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                    {" "}
                    <span>
                      Real-time cloud cost monitoring and alerts
                    </span>
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                    {" "}
                    <span>
                      AI-powered optimization recommendations
                    </span>
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                    {" "}
                    <span>
                      Cost allocation and chargeback automation
                    </span>
                  </li>
                </ul>
              </div>
              <div className="col-lg-6 col-md-12 finops-hero-right">
                <div className="finops-overview-card diagonal-border">
                  <div className="finops-card-header">
                    <h3 className="finops-card-title">
                      Cost Savings Overview
                    </h3>
                    <span className="finops-badge-active">
                      {" "}
                      <i className="fas fa-circle" aria-hidden="true"></i>
                      {" Active "}
                    </span>
                  </div>
                  <div className="finops-data-cards">
                    <div className="finops-data-card finops-data-card-blue diagonal-border">
                      <div className="finops-data-value">
                        $2.8M
                      </div>
                      <div className="finops-data-label">
                        Annual Savings
                      </div>
                    </div>
                    <div className="finops-data-card finops-data-card-green diagonal-border">
                      <div className="finops-data-value">
                        42%
                      </div>
                      <div className="finops-data-label">
                        Cost Reduction
                      </div>
                    </div>
                  </div>
                  <div className="finops-key-metrics">
                    <h4 className="finops-metrics-title">
                      KEY METRICS
                    </h4>
                    <div className="finops-metrics-list">
                      <div className="finops-metric-row diagonal-border">
                        <i className="fas fa-cloud finops-metric-icon" aria-hidden="true"></i>
                        {" "}
                        <span className="finops-metric-name">
                        Idle Resources Found
                        </span>
                        {" "}
                        <span className="finops-metric-value finops-metric-positive">
                        247
                        </span>
                      </div>
                      <div className="finops-metric-row diagonal-border">
                        <i className="fas fa-chart-bar finops-metric-icon" aria-hidden="true"></i>
                        {" "}
                        <span className="finops-metric-name">
                        Optimization Rate
                        </span>
                        {" "}
                        <span className="finops-metric-value finops-metric-positive">
                        89%
                        </span>
                      </div>
                      <div className="finops-metric-row diagonal-border">
                        <i className="fas fa-bullseye finops-metric-icon" aria-hidden="true"></i>
                        {" "}
                        <span className="finops-metric-name">
                        Budget Compliance
                        </span>
                        {" "}
                        <span className="finops-metric-value finops-metric-positive">
                        96%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SolutionTestimonials heading={['Loved by DevOps Teams Worldwide']} metric="RI²" />
        <section className="finops-why-section">
          <div className="container">
            <div className="finops-why-header">
              <h2 className="finops-why-title">
                Why Organizations Choose scout for FinOps
              </h2>
              <p className="finops-why-subtitle">
                Reduce cloud waste without compromising reliability. Get visibility, control, and optimization across your entire multi-cloud infrastructure.
              </p>
            </div>
            <div className="row finops-why-cards">
              <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
                <div className="finops-why-card diagonal-border">
                  <div className="finops-why-icon diagonal-border">
                    <i className="fas fa-dollar-sign" aria-hidden="true"></i>
                  </div>
                  <h3 className="finops-why-card-title">
                    Reduce Cloud Spend by 40%
                  </h3>
                  <p className="finops-why-card-description">
                    Identify and eliminate waste across AWS, Azure, and GCP. Our AI analyzes usage patterns and recommends right-sizing, reserved instances, and spot usage to cut costs by an average of 40%.
                  </p>
                  <div className="finops-why-metric diagonal-border">
                    <span className="finops-why-metric-value">
                      40%
                    </span>
                    {" "}
                    <span className="finops-why-metric-label">
                      avg savings
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
                <div className="finops-why-card diagonal-border">
                  <div className="finops-why-icon diagonal-border">
                    <i className="fas fa-eye" aria-hidden="true"></i>
                  </div>
                  <h3 className="finops-why-card-title">
                    Complete Cost Visibility
                  </h3>
                  <p className="finops-why-card-description">
                    Know exactly where every dollar goes. Tag-based cost allocation, department chargebacks, and project-level tracking give you granular visibility into cloud spending across teams and applications.
                  </p>
                  <div className="finops-why-metric diagonal-border">
                    <span className="finops-why-metric-value">
                      100%
                    </span>
                    {" "}
                    <span className="finops-why-metric-label">
                      visibility
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
                <div className="finops-why-card diagonal-border">
                  <div className="finops-why-icon diagonal-border">
                    <i className="fas fa-bullseye" aria-hidden="true"></i>
                  </div>
                  <h3 className="finops-why-card-title">
                    Optimize Without Risk
                  </h3>
                  <p className="finops-why-card-description">
                    Balance cost and performance with confidence. Our RI²-based recommendations ensure optimizations never compromise reliability or user experience—only eliminate true waste.
                  </p>
                  <div className="finops-why-metric diagonal-border">
                    <span className="finops-why-metric-value">
                      0
                    </span>
                    {" "}
                    <span className="finops-why-metric-label">
                      Zero downtime
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="finops-features-section">
        <div className="container">
          <div className="finops-features-header">
            <h2 className="finops-features-main-title">
              Complete FinOps Platform
            </h2>
            <p className="finops-features-main-description">
              Everything you need to optimize cloud costs while maintaining reliability
            </p>
          </div>
          <div className="finops-feature-item">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12">
                <div className="finops-feature-content">
                  <div className="finops-feature-badge">
                    <span>
                      Cost Intelligence
                    </span>
                  </div>
                  <h3 className="finops-feature-title">
                    {"Real-Time Cost Monitoring & Alerts"}
                  </h3>
                  <p className="finops-feature-description">
                    Track spending in real-time across all cloud providers. Get instant alerts when costs spike unexpectedly, budgets are approaching limits, or anomalous spending patterns are detected.
                  </p>
                  <ul className="finops-feature-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Multi-cloud cost aggregation (AWS, Azure, GCP, Oracle)
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Real-time spending alerts and budget thresholds
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Anomaly detection for unexpected cost increases
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Cost forecasting with ML-powered predictions
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 col-md-12">
                <div className="finops-feature-image">
                  <div className="finops-image-preview">
                    <img src="/Images/Solution/Real_Time%20_Cost%20_Monitoring_Alerts.jpg" alt="Real-Time Cost Monitoring Dashboard" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="finops-feature-item finops-feature-reverse">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12">
                <div className="finops-feature-image">
                  <div className="finops-image-preview">
                    <img src="/Images/Solution/e-commerceandretail2.jpeg" alt="AI-Powered Optimization" className="img-fluid" />
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12">
                <div className="finops-feature-content">
                  <div className="finops-feature-badge">
                    <span>
                      Smart Recommendations
                    </span>
                  </div>
                  <h3 className="finops-feature-title">
                    AI-Powered Optimization Recommendations
                  </h3>
                  <p className="finops-feature-description">
                    Let AI analyze your usage patterns and recommend optimizations. From right-sizing instances to identifying idle resources and suggesting reserved instance purchases, our engine finds savings automatically.
                  </p>
                  <ul className="finops-feature-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Instance right-sizing recommendations with impact analysis
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Idle and underutilized resource identification
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Reserved instance and savings plan optimization
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Storage tier and lifecycle policy recommendations
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="finops-feature-item">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12">
                <div className="finops-feature-content">
                  <div className="finops-feature-badge">
                    <span>
                      Cost Allocation
                    </span>
                  </div>
                  <h3 className="finops-feature-title">
                    {"Tag-Based Cost Allocation & Chargeback"}
                  </h3>
                  <p className="finops-feature-description">
                    Allocate costs accurately to teams, projects, and departments. Automated tag enforcement, showback/chargeback reporting, and custom allocation rules make cost accountability effortless.
                  </p>
                  <ul className="finops-feature-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Automated tag-based cost allocation and grouping
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Department and project-level chargeback reports
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Custom allocation rules and cost split logic
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Shared resource cost distribution algorithms
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 col-md-12">
                <div className="finops-feature-image">
                  <div className="finops-image-preview">
                    <img src="/Images/Solution/Tag_Based_Cost_Allocation_Chargeback.jpg" alt={"Cost Allocation & Chargeback"} className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="finops-feature-item finops-feature-reverse">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12">
                <div className="finops-feature-image">
                  <div className="finops-image-preview">
                    <img src="/Images/Solution/Budget_Management_Policy_Enforcement.jpg" alt="Budget Management Dashboard" className="img-fluid" />
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12">
                <div className="finops-feature-content">
                  <div className="finops-feature-badge">
                    <span>
                      {"Governance & Control"}
                    </span>
                  </div>
                  <h3 className="finops-feature-title">
                    {"Budget Management & Policy Enforcement"}
                  </h3>
                  <p className="finops-feature-description">
                    Set budgets, enforce policies, and prevent cost overruns. Automated alerts, approval workflows, and policy-based controls keep spending within guardrails while maintaining agility.
                  </p>
                  <ul className="finops-feature-list">
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Multi-level budget tracking (org, team, project)
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Automated alerts at configurable budget thresholds
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Policy-based resource provisioning controls
                      </span>
                    </li>
                    <li>
                      <i className="fa-regular fa-circle-check" aria-hidden="true"></i>
                      {" "}
                      <span>
                        Approval workflows for high-cost resource requests
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="finops-integrations-section">
        <div className="container">
          <div className="finops-integrations-header">
            <h2 className="finops-integrations-title">
              Works Across Your Cloud Stack
            </h2>
            <p className="finops-integrations-subtitle">
              Unified cost management for every cloud provider, platform, and tool you use.
            </p>
          </div>
          <div className="row finops-integration-cards">
            <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
              <div className="finops-integration-card">
                <div className="finops-integration-icon">
                  <i className="fas fa-cloud" aria-hidden="true"></i>
                </div>
                <h3 className="finops-integration-card-title">
                  Cloud Providers
                </h3>
                <ul className="finops-integration-list">
                  <li>
                    Amazon AWS
                  </li>
                  <li>
                    Microsoft Azure
                  </li>
                  <li>
                    Google Cloud
                  </li>
                  <li>
                    Oracle Cloud
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
              <div className="finops-integration-card">
                <div className="finops-integration-icon">
                  <i className="fas fa-cube" aria-hidden="true"></i>
                </div>
                <h3 className="finops-integration-card-title">
                  Container Platforms
                </h3>
                <ul className="finops-integration-list">
                  <li>
                    Kubernetes
                  </li>
                  <li>
                    Docker
                  </li>
                  <li>
                    OpenShift
                  </li>
                  <li>
                    ECS/EKS
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
              <div className="finops-integration-card">
                <div className="finops-integration-icon">
                  <i className="fas fa-chart-bar" aria-hidden="true"></i>
                </div>
                <h3 className="finops-integration-card-title">
                  FinOps Tools
                </h3>
                <ul className="finops-integration-list">
                  <li>
                    CloudHealth
                  </li>
                  <li>
                    Cloudability
                  </li>
                  <li>
                    Apptio
                  </li>
                  <li>
                    CloudZero
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
              <div className="finops-integration-card">
                <div className="finops-integration-icon">
                  <i className="fas fa-sync-alt" aria-hidden="true"></i>
                </div>
                <h3 className="finops-integration-card-title">
                  Business Intelligence
                </h3>
                <ul className="finops-integration-list">
                  <li>
                    Tableau
                  </li>
                  <li>
                    Power BI
                  </li>
                  <li>
                    Looker
                  </li>
                  <li>
                    Grafana
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FaqSection
        description="Get answers to common questions about scout and our network monitoring platform."
        items={[
          { question: 'What makes scout different from other monitoring platforms?', answer: "Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Intelligence Index (RI²) in a single dashboard. Our AI doesn't just alert you—it predicts issues before they happen and recommends fixes." },
          { question: 'How does Scout intelligence work?', answer: "Scout uses advanced machine learning algorithms to analyze patterns in your infrastructure data. It learns from historical incidents, identifies anomalies, and predicts potential issues before they impact your services. The AI continuously improves its accuracy by learning from your environment's unique characteristics." },
          { question: 'How do I get started with Scout', answer: "Getting started is simple. Schedule a free RI² assessment with our team, and we'll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools." },
          { question: 'Do I need to replace my existing monitoring tools?', answer: 'No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.' },
          { question: 'How much can I actually save with scout', answer: 'Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.' },
          { question: 'Is my data secure?', answer: "Absolutely. Security is our top priority. scout uses enterprise-grade encryption for data in transit and at rest. We're SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information." },
          { question: 'Can I use scout for compliance and SLA reporting?', answer: 'Yes, scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Intelligence Index (RI²) gives you a single metric to track service reliability across all your infrastructure.' },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"FAQPage\",\n  \"mainEntity\": [\n    {\n      \"@type\": \"Question\",\n      \"name\": \"What makes scout different from other monitoring platforms?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Intelligence Index (RI²) in a single dashboard. Our AI doesn't just alert you—it predicts issues before they happen and recommends fixes.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How does Scout intelligence work?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Scout uses advanced machine learning algorithms to analyze patterns in your infrastructure data. It learns from historical incidents, identifies anomalies, and predicts potential issues before they impact your services. The AI continuously improves its accuracy by learning from your environment's unique characteristics.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How do I get started with Scout\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Getting started is simple. Schedule a free RI² assessment with our team, and we'll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Do I need to replace my existing monitoring tools?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"How much can I actually save with scout\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Is my data secure?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Absolutely. Security is our top priority. scout uses enterprise-grade encryption for data in transit and at rest. We're SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information.\"\n      }\n    },\n    {\n      \"@type\": \"Question\",\n      \"name\": \"Can I use scout for compliance and SLA reporting?\",\n      \"acceptedAnswer\": {\n        \"@type\": \"Answer\",\n        \"text\": \"Yes, scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Intelligence Index (RI²) gives you a single metric to track service reliability across all your infrastructure.\"\n      }\n    }\n  ]\n}\n" }} />
      <CustomerSuccess />
      <SuccessCta
        description="Join hundreds of companies reducing downtime and improving reliability with scout."
      />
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
