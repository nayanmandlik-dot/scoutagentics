// Generated from the live site by scripts/migrate; safe to edit by hand.
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import HubSpotForm from '../../../../components/forms/HubSpotForm';
import LegacyRuntime from '../../../../components/runtime/LegacyRuntime';
import SiteFooter from '../../../../components/site/SiteFooter';

const scripts = [
  {
    "src": "https://www.googletagmanager.com/gtag/js?id=G-H7C27QBC71"
  },
  {
    "src": "/legacy/694423d3b9.js"
  },
  {
    "src": "/legacy/adf4aef123.js"
  },
  {
    "src": "/JS/Home.js"
  },
  {
    "src": "/JS/offcanvas.js"
  },
  {
    "src": "https://cdnjs.cloudflare.com/ajax/libs/popper.js/2.11.3/umd/popper.min.js"
  },
  {
    "src": "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
  },
  {
    "src": "/legacy/ae84b007ba.js"
  },
  {
    "src": "//js.hsforms.net/forms/embed/v2.js"
  }
];

export default function Page() {
  return (
    <>
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Scout" />
      <meta name="keywords" content="agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/documentation.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" sizes="96x96" href="/Images/favicon-96x96.png" />
      <link rel="icon" type="image/svg+xml" href="/Images/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/Images/logoforios.png" />
      <meta property="og:image" content="https://www.scoutagentics.com/Images/Usecases-feature/feature/RPI/Reliability Path Index1.png" />
      <title>
        {"Scout Documentation | Technical Guides & API Reference"}
      </title>
      <meta name="title" content={"Scout Documentation | Complete Technical Documentation & Guides"} />
      <meta name="description" content="Complete technical documentation, guides, and API reference for Scout. Learn how to monitor, optimize, and maintain your infrastructure reliability." />
      <link rel="canonical" href="https://www.scoutagentics.com/Documentation.html" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" rel="stylesheet" />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      {" "}
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-Documentation">
      {" "}
      {" "}
      {" "}
      {" "}
      <div className="doc-bg-wrap">
        {" "}
        {" "}
        <section className="doc-header">
          {" "}
          <div className="container">
            {" "}
            <h1>
              Scout Platform Documentation
            </h1>
            {" "}
            <p>
              Complete technical documentation, guides, and API reference for Scout. Learn how to monitor, optimize, and maintain your infrastructure reliability.
            </p>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section className="doc-container">
          {" "}
          <div className="container">
            {" "}
            <div className="row">
              {" "}
              {" "}
              <div className="col-lg-3">
                {" "}
                <div className="doc-sidebar">
                  {" "}
                  <h2>
                    Navigation
                  </h2>
                  {" "}
                  <div className="doc-sidebar-nav">
                    {" "}
                    <div className="nav-section expanded">
                      {" "}
                      <div className="nav-section-title expanded" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-book-open"></i>
                        {" Getting Started"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-down chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#intro" className="active" data-lx-onclick="showSection('intro')">
                        Introduction
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#getting-started" data-lx-onclick="showSection('getting-started')">
                        Quick Start Guide
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#portal-layout" data-lx-onclick="showSection('portal-layout')">
                        Portal Layout
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-cube"></i>
                        {" Core Concepts"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#rpi-score" data-lx-onclick="showSection('rpi-score')">
                        RI² Score Reference
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#user-types" data-lx-onclick="showSection('user-types')">
                        {"User Types & Permissions"}
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#navigation-arch" data-lx-onclick="showSection('navigation-arch')">
                        Navigation Architecture
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-desktop"></i>
                        {" MonitorIT"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#monitorit" data-lx-onclick="showSection('monitorit')">
                        Overview
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#my-cloud" data-lx-onclick="showSection('my-cloud')">
                        My Cloud
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#my-observability" data-lx-onclick="showSection('my-observability')">
                        My Observability
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#my-alerts" data-lx-onclick="showSection('my-alerts')">
                        My Alerts
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#my-dashboard" data-lx-onclick="showSection('my-dashboard')">
                        My Dashboard
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-chart-line"></i>
                        {" AnalyzeIT"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#analyzeit" data-lx-onclick="showSection('analyzeit')">
                        Overview
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#agentic-workforces" data-lx-onclick="showSection('agentic-workforces')">
                        Agentic Workforces
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#ai-agents" data-lx-onclick="showSection('ai-agents')">
                        AI Agents
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-cogs"></i>
                        {" ManageIT"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#manageit" data-lx-onclick="showSection('manageit')">
                        Overview
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#manage-apps" data-lx-onclick="showSection('manage-apps')">
                        Manage Apps
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#manage-other" data-lx-onclick="showSection('manage-other')">
                        Other Management
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-code"></i>
                        {" RecodeIT"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#recodeit" data-lx-onclick="showSection('recodeit')">
                        Overview
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-graduation-cap"></i>
                        {" LearnIT"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#learnit" data-lx-onclick="showSection('learnit')">
                        Overview
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#help-docs" data-lx-onclick="showSection('help-docs')">
                        {"Help & Documentation"}
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-robot"></i>
                        {" AGI"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#agi" data-lx-onclick="showSection('agi')">
                        Overview
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#agi-dashboard" data-lx-onclick="showSection('agi-dashboard')">
                        AI Dashboard
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#oracle" data-lx-onclick="showSection('oracle')">
                        The Oracle
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#agi-management" data-lx-onclick="showSection('agi-management')">
                        Agent Management
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-shield-alt"></i>
                        {" AdminIT"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#adminit" data-lx-onclick="showSection('adminit')">
                        Overview
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#sso-config" data-lx-onclick="showSection('sso-config')">
                        SSO Configuration
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#token-mgmt" data-lx-onclick="showSection('token-mgmt')">
                        Token Management
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-plug"></i>
                        {" Integrations"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#alert-policies" data-lx-onclick="showSection('alert-policies')">
                        Alert Global Policies
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#slack-webhook" data-lx-onclick="showSection('slack-webhook')">
                        Slack Webhook
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#web-elements" data-lx-onclick="showSection('web-elements')">
                        Web Elements
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="nav-section">
                      {" "}
                      <div className="nav-section-title" data-lx-onclick="toggleSection(this)">
                        {" "}
                        <span>
                        <i className="fa-solid fa-question-circle"></i>
                        {" FAQ & Reference"}
                        </span>
                        {" "}
                        <i className="fas fa-chevron-right chevron-icon" aria-hidden="true"></i>
                        {" "}
                      </div>
                      {" "}
                      <ul className="nav-items">
                        {" "}
                        <li>
                        <a href="#faq" data-lx-onclick="showSection('faq')">
                        FAQ
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#glossary" data-lx-onclick="showSection('glossary')">
                        Glossary
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#page-index" data-lx-onclick="showSection('page-index')">
                        Page Index
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#release-notes" data-lx-onclick="showSection('release-notes')">
                        Release Notes
                        </a>
                        </li>
                        {" "}
                        <li>
                        <a href="#support" data-lx-onclick="showSection('support')">
                        {"Support & Contact"}
                        </a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-9">
                {" "}
                <div className="doc-content">
                  <div className="doc-content-wrapper">
                    {" "}
                    {" "}
                    <div className="doc-content-section active" id="intro">
                      {" "}
                      <h2 className="doc-title-major">
                        Welcome to Scout Documentation
                      </h2>
                      {" "}
                      <p className="lead">
                        Scout is an Agentic Event Intelligence System powered by Amazon Bedrock. It provides enterprise-grade monitoring, analytics, and AI-driven insights for IT operations. The platform combines real-time infrastructure monitoring with intelligent AI agents that analyze, predict, and remediate issues across your technology environment.
                      </p>
                      {" "}
                      <div className="info-box">
                        {" "}
                        <div className="info-box-icon">
                        <i className="fa-brands fa-readme" aria-hidden="true"></i>
                        </div>
                        {" "}
                        <div>
                        {" "}
                        <span className="doc-term">
                        {"What You'll Learn"}
                        </span>
                        {" "}
                        <ul>
                        {" "}
                        <li>
                        How to set up and configure Scout portal
                        </li>
                        {" "}
                        <li>
                        Understanding the Reliability Intelligence Index (RI²) Score
                        </li>
                        {" "}
                        <li>
                        Integrating with your existing tools and workflows
                        </li>
                        {" "}
                        <li>
                        Advanced monitoring strategies and best practices
                        </li>
                        {" "}
                        </ul>
                        {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <h3 className="doc-title-minor">
                        Key Capabilities
                      </h3>
                      {" "}
                      <div className="row g-3 mb-4">
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        Real-Time Monitoring
                        </p>
                        <p>
                        Monitor cloud infrastructure, applications, and network paths with the proprietary RI² Score for millisecond precision and instant alerting.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        AI-Powered Analytics
                        </p>
                        <p>
                        Eight specialized AI agents (The Drifter, Trender, Blender, Predictor, Situation, Prophet, Surveyor, and Agentic Workforces) deliver automated analysis.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        Custom Agent Builder
                        </p>
                        <p>
                        The Oracle allows customers to create custom AI agents without coding experience through a conversational interface.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        Enterprise Administration
                        </p>
                        <p>
                        Full account management, SSO/SAML configuration, API token management, audit logging, and compliance (HIPAA, SOC 2).
                        </p>
                        </div>
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="meta-table">
                        {" "}
                        <table className="table table-borderless mb-0">
                        <tbody>
                        <tr>
                        <td className="meta-label">
                        Version
                        </td>
                        <td>
                        2.0.0
                        </td>
                        </tr>
                        <tr>
                        <td className="meta-label">
                        Platform
                        </td>
                        <td>
                        <code>
                        portal.scoutagentics.com
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td className="meta-label">
                        Compliance
                        </td>
                        <td>
                        HIPAA Compliant · SOC 2 Certified
                        </td>
                        </tr>
                        <tr>
                        <td className="meta-label">
                        Patent
                        </td>
                        <td>
                        US66890549 (Pending)
                        </td>
                        </tr>
                        <tr>
                        <td className="meta-label">
                        Date
                        </td>
                        <td>
                        March 2026
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                      <div className="tip-box">
                        <span className="doc-term">
                        Tip:
                        </span>
                        {" The Scout portal is accessible at "}
                        <code>
                        {" portal.scoutagentics.com"}
                        </code>
                        . Contact your administrator for login credentials or SSO configuration.
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="getting-started">
                      {" "}
                      <h2 className="doc-title-major">
                        2. Getting Started
                      </h2>
                      {" "}
                      <h3 className="doc-title-minor">
                        Logging In
                      </h3>
                      {" "}
                      <p>
                        {"Navigate to "}
                        <code>
                        portal.scoutagentics.com
                        </code>
                        {" in your web browser. Scout supports both standard email/password authentication and enterprise Single Sign-On (SSO) via SAML."}
                      </p>
                      {" "}
                      <p>
                        If your organization has SSO configured, click the SSO login option and you will be redirected to your identity provider. Otherwise, enter your email address and password to access the portal.
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        System Data Flow
                      </h3>
                      {" "}
                      <div className="img-placeholder">
                        <img src="/Images/Documentation/img6.png" alt="System Data Flow" className="img-fluid" />
                        <span className="img-caption">
                        System Data Flow Architecture
                        </span>
                      </div>
                      {" "}
                      <h3 className="doc-title-minor">
                        User Types and Permissions
                      </h3>
                      {" "}
                      <p>
                        {"Scout supports three user roles — Admin, Power, and Restricted — each with a different level of access. See the "}
                        <a href="#user-types" data-lx-onclick="showSection('user-types')">
                        {"User Types & Permissions reference"}
                        </a>
                        {" for the full access-level breakdown."}
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        Portal Layout
                      </h3>
                      {" "}
                      <p>
                        After logging in, you will see the main portal interface with the following elements:
                      </p>
                      {" "}
                      <ul className="styled-list">
                        {" "}
                        <li>
                        <span className="doc-term">
                        Top Navigation Bar:
                        </span>
                        {" Contains the seven main menu sections (MonitorIT through AdminIT), each with a dropdown of sub-pages."}
                        </li>
                        {" "}
                        <li>
                        <span className="doc-term">
                        Header Bar:
                        </span>
                        {" Displays the Scout logo, tagline, Bishop AI assistant button, light/dark mode toggle, and user profile."}
                        </li>
                        {" "}
                        <li>
                        <span className="doc-term">
                        Content Area:
                        </span>
                        {" The main workspace area that displays the selected page content."}
                        </li>
                        {" "}
                        <li>
                        <span className="doc-term">
                        Footer:
                        </span>
                        {" Shows compliance badges (HIPAA, SOC 2), patent information, version number, and system status."}
                        </li>
                        {" "}
                      </ul>
                      {" "}
                      <h3 className="doc-title-minor">
                        Quick Tour
                      </h3>
                      {" "}
                      <p>
                        {"New users can access a guided tour via "}
                        <span className="doc-term">
                        {"LearnIT > Quick Tour"}
                        </span>
                        . This activates an interactive overlay that walks you through the key features and navigation elements.
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        Bishop AI Assistant
                      </h3>
                      {" "}
                      <p>
                        The Bishop AI assistant is available via the header bar icon. Bishop can answer questions about monitoring data, RI² scores, and help navigate the platform.
                      </p>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="portal-layout">
                      {" "}
                      <h3 className="doc-title-major">
                        Portal Layout Essentials
                      </h3>
                      {" "}
                      <div className="img-placeholder">
                        <img src="/Images/Documentation/scout-portal-archi.webp" alt="Portal Navigation Architecture" className="img-fluid" />
                        <span className="img-caption">
                        Portal Navigation Architecture
                        </span>
                      </div>
                      {" "}
                      <p>
                        {"The portal is organized into seven main sections — MonitorIT, AnalyzeIT, ManageIT, RecodeIT, LearnIT, AGI, and AdminIT. See the "}
                        <a href="#navigation-arch" data-lx-onclick="showSection('navigation-arch')">
                        Navigation Architecture reference
                        </a>
                        {" for the full page-by-page breakdown of each section."}
                      </p>
                      {" "}
                      <p>
                        Additional header features include the Bishop AI assistant (accessible via the header icon), a light/dark mode toggle, and user profile management.
                      </p>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="monitorit">
                      {" "}
                      <h2 className="doc-title-major">
                        3. MonitorIT
                      </h2>
                      {" "}
                      <p className="lead">
                        MonitorIT is the primary monitoring hub, providing real-time visibility into your cloud infrastructure, application performance, and alert management. All monitoring data feeds into the proprietary RI² Score system for unified health assessment.
                      </p>
                      {" "}
                      <div className="row g-3 mb-4">
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        My Cloud
                        </p>
                        <p>
                        Comprehensive view of your cloud infrastructure monitoring with status and key performance indicators.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        My Observability
                        </p>
                        <p>
                        Central dashboard for RI² Score monitoring, performance metrics, and historical comparisons.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        My Alerts
                        </p>
                        <p>
                        Central alert management console for viewing, acknowledging, and managing alerts across all resources.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        My Dashboard
                        </p>
                        <p>
                        Customizable dashboard views where you can create personalized monitoring layouts.
                        </p>
                        </div>
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="my-cloud">
                      <h3 className="doc-title-major">
                        3.1 My Cloud
                      </h3>
                      <p>
                        The My Cloud page provides a comprehensive view of your cloud infrastructure monitoring. It displays monitored cloud resources, their status, and key performance indicators.
                      </p>
                    </div>
                    {" "}
                    <div className="doc-content-section" id="my-observability">
                      {" "}
                      <h3 className="doc-title-major">
                        3.2 My Observability
                      </h3>
                      {" "}
                      <p>
                        My Observability is the central dashboard for RI² Score monitoring and performance metrics.
                      </p>
                      {" "}
                      <div className="img-placeholder">
                        <img src="/Images/Documentation/EIS.webp" alt="My Observability Dashboard" className="img-fluid" />
                        <span className="img-caption">
                        My Observability Dashboard
                        </span>
                      </div>
                      {" "}
                      <h4>
                        Key features include:
                      </h4>
                      {" "}
                      <ul className="styled-list">
                        {" "}
                        <li>
                        RI² Score overview with trending indicators
                        </li>
                        {" "}
                        <li>
                        Application-level performance breakdown
                        </li>
                        {" "}
                        <li>
                        Location-based monitoring views
                        </li>
                        {" "}
                        <li>
                        Historical RI² Score comparisons and moving averages
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="my-alerts">
                      <h3 className="doc-title-major">
                        {"3.3 My Alerts & 3.4 My Alerts Summary"}
                      </h3>
                      <p>
                        The My Alerts page is your central alert management console. It displays active alerts across all monitored resources, allowing you to view, acknowledge, and manage alerts.
                      </p>
                      <p>
                        My Alerts Summary provides an aggregated overview of alert trends and patterns. Use this view for operational reporting and trend analysis.
                      </p>
                    </div>
                    {" "}
                    <div className="doc-content-section" id="my-dashboard">
                      {" "}
                      <h3 className="doc-title-major">
                        3.5 My Dashboard
                      </h3>
                      {" "}
                      <p>
                        My Dashboard provides customizable dashboard views where you can create personalized monitoring layouts.
                      </p>
                      {" "}
                      <div className="img-placeholder">
                        <img src="/Images/Documentation/dashboard-overview.webp" alt="Dashboard Types Overview" className="img-fluid" />
                        <span className="img-caption">
                        Dashboard Types Overview
                        </span>
                      </div>
                      {" "}
                      <h4 className="doc-title-minor">
                        Dashboard Types
                      </h4>
                      {" "}
                      <div className="card-stack">
                        {" "}
                        <div className="card info-card">
                        {" "}
                        <div className="card-body">
                        {" "}
                        <h5>
                        Home Dashboard
                        </h5>
                        {" "}
                        <ul>
                        {" "}
                        <li>
                        Details on active applications and monitoring points connected to the account
                        </li>
                        {" "}
                        <li>
                        Shows if any monitoring points are down
                        </li>
                        {" "}
                        <li>
                        Displays the various locations of monitoring points
                        </li>
                        {" "}
                        <li>
                        Shows count of active Applications, Monitoring Points, Alerts, and Scout Users
                        </li>
                        {" "}
                        </ul>
                        {" "}
                        </div>
                        {" "}
                        </div>
                        {" "}
                        <div className="card info-card">
                        {" "}
                        <div className="card-body">
                        {" "}
                        <h5>
                        Monitoring States Dashboard
                        </h5>
                        {" "}
                        <ul>
                        {" "}
                        <li>
                        Insight into Latency, Data Loss, and Data Jitter values for all applications from each monitoring point
                        </li>
                        {" "}
                        <li>
                        View live stats by clicking the blue tile for a specific monitoring point (real-time values from last hour)
                        </li>
                        {" "}
                        <li>
                        Captures historical data with date picker for reviewing performance on specific dates
                        </li>
                        {" "}
                        </ul>
                        {" "}
                        </div>
                        {" "}
                        </div>
                        {" "}
                        <div className="card info-card">
                        {" "}
                        <div className="card-body">
                        {" "}
                        <h5>
                        Observability Dashboard
                        </h5>
                        {" "}
                        <ul>
                        {" "}
                        <li>
                        Real-time alerts of network and application-level performance
                        </li>
                        {" "}
                        <li>
                        Proactive access to identify network issues before they impact operations
                        </li>
                        {" "}
                        <li>
                        Insights into trends and optimization
                        </li>
                        {" "}
                        </ul>
                        {" "}
                        </div>
                        {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="analyzeit">
                      {" "}
                      <h2 className="doc-title-major">
                        4. AnalyzeIT
                      </h2>
                      {" "}
                      <p className="lead">
                        {"AnalyzeIT houses Scout's suite of AI-powered analytics agents. Each agent is a specialized AI system designed to analyze specific aspects of your IT environment. These agents leverage Amazon Bedrock foundation models to deliver intelligent, automated analysis."}
                      </p>
                      {" "}
                      <div className="note-box">
                        <span className="doc-term">
                        Note:
                        </span>
                        {" All AnalyzeIT agents are trademarked and patent-pending technologies unique to Scout. Each agent has an AI Score indicating its confidence and accuracy rating."}
                      </div>
                      {" "}
                      <div className="row g-3 mb-4">
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        The Drifter™
                        </p>
                        <p>
                        Configuration Drift Detection — Continuously monitors for configuration changes that deviate from established baselines.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        The Trender™
                        </p>
                        <p>
                        Agent of Pattern Recognition — Employs Lean Six Sigma DMAIC methodology with EMA and Kaufman 50-Day Adaptive Moving Average algorithms.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        The Blender™
                        </p>
                        <p>
                        Six Sigma Correlation Agent — Performs multi-source correlation analysis using Six Sigma statistical methods including Pareto analysis.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        The Predictor™
                        </p>
                        <p>
                        RI² Improvement Oracle — Uses Monte Carlo simulations (up to 100,000 iterations) with 30-day moving average analysis.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        The Situation™
                        </p>
                        <p>
                        Custom DX-O₂ Situation Builder — Specialized agent for Broadcom DX-O₂ alarm analysis and root cause correlation.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        The Prophet™
                        </p>
                        <p>
                        Network Forecaster — Live network path analysis and forecasting using the Path Prophecy tool.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        The Surveyor™
                        </p>
                        <p>
                        Agent of Custom Intelligence — AI-powered visualization engine that accepts natural language prompts and generates custom widgets.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        Agentic Workforces
                        </p>
                        <p>
                        Unified command center with three-column layout: RI² Scores, Workforce Agents, and Workforce Responses.
                        </p>
                        </div>
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="agentic-workforces">
                      {" "}
                      <h3 className="doc-title-major">
                        4.1 Agentic Workforces
                      </h3>
                      {" "}
                      <div className="img-placeholder">
                        <img src="/Images/Documentation/img4.png" alt="Agentic Workforces Architecture" className="img-fluid" />
                        <span className="img-caption">
                        Agentic Workforces Architecture
                        </span>
                      </div>
                      {" "}
                      <p>
                        Unified command center with three-column layout:
                      </p>
                      {" "}
                      <ul className="styled-list">
                        {" "}
                        <li>
                        <span className="doc-term">
                        RI² Scores:
                        </span>
                        {" Displays current RI² scores across monitored resources."}
                        </li>
                        {" "}
                        <li>
                        <span className="doc-term">
                        Workforce Agents:
                        </span>
                        {" Lists all active AI agents with individual AI scores."}
                        </li>
                        {" "}
                        <li>
                        <span className="doc-term">
                        Workforce Responses:
                        </span>
                        {" Shows the latest responses and analyses generated by the AI agents."}
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="ai-agents">
                      {" "}
                      <h3 className="doc-title-major">
                        AI Agents Detail
                      </h3>
                      {" "}
                      <h4 className="doc-title-minor">
                        4.2 The Drifter™ — Configuration Drift Detection
                      </h4>
                      <p>
                        Continuously monitors for configuration changes that deviate from established baselines. Analyzes RI² score drift across applications and locations with application and location selector filters.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        4.3 The Trender™ — Agent of Pattern Recognition
                      </h4>
                      <p>
                        Employs Lean Six Sigma DMAIC methodology with Exponential Moving Average (EMA) and Kaufman 50-Day Adaptive Moving Average algorithms to detect meaningful trends while filtering out noise.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        4.4 The Blender™ — Six Sigma Correlation Agent
                      </h4>
                      <p>
                        Performs multi-source correlation analysis using Six Sigma statistical methods including Pareto analysis. Supports both predefined analysis questions and custom natural language queries.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        4.5 The Predictor™ — RI² Improvement Oracle
                      </h4>
                      <p>
                        Uses Monte Carlo simulations (up to 100,000 iterations) with 30-day moving average analysis to forecast RI² score improvements and enable data-driven capacity planning.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        4.6 The Situation™ — Custom DX-O₂ Situation Builder
                      </h4>
                      <p>
                        {"Specialized agent for Broadcom DX-O₂ alarm analysis. Correlates alarms from Broadcom's DX Operational Observability platform for faster root cause analysis."}
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        4.7 The Prophet™ — Network Forecaster
                      </h4>
                      <p>
                        Live network path analysis and forecasting using the Path Prophecy tool. Predicts potential issues before they affect end-user experience.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        4.8 The Surveyor™ — Agent of Custom Intelligence
                      </h4>
                      <p>
                        AI-powered visualization engine that accepts natural language prompts and generates custom widgets, charts, and data visualizations on demand.
                      </p>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="manageit">
                      {" "}
                      <h2 className="doc-title-major">
                        5. ManageIT
                      </h2>
                      {" "}
                      <p className="lead">
                        ManageIT provides comprehensive configuration management for all monitored resources.
                      </p>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        Page
                        </th>
                        <th>
                        Description
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage Apps
                        </span>
                        </td>
                        <td>
                        Application grid with card, list, and catalog views. Add, edit, or remove applications.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage MPs
                        </span>
                        </td>
                        <td>
                        Management Packs — configuration templates for monitoring rules.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage Alert Policies
                        </span>
                        </td>
                        <td>
                        Alert Group Policies defining rules and thresholds.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage Policies
                        </span>
                        </td>
                        <td>
                        AppNeta monitoring policy configuration displayed as cards.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage Policy Groups
                        </span>
                        </td>
                        <td>
                        Organize related monitoring policies in hierarchical groups.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage Services
                        </span>
                        </td>
                        <td>
                        Logical groupings of monitored resources as cards.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage Entities
                        </span>
                        </td>
                        <td>
                        View all entity collections — fundamental monitored objects.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage Schedules
                        </span>
                        </td>
                        <td>
                        Daily, weekly, and custom scheduling patterns.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage Tags
                        </span>
                        </td>
                        <td>
                        Flexible labeling system with “Applied On” associations.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Manage Sources
                        </span>
                        </td>
                        <td>
                        Data source integrations: AppNeta, AWS, O2 (Broadcom DX).
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Configure Collector
                        </span>
                        </td>
                        <td>
                        Generic data collector agent with Client ID, Display Name, Location, and Account Registration Token.
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="manage-apps">
                      {" "}
                      <h3 className="doc-title-major">
                        5.1 Manage Apps
                      </h3>
                      {" "}
                      <p>
                        Displays all registered applications as a grid of cards. Add, edit, or remove applications from monitoring.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        App Views
                      </h4>
                      <p>
                        {"The Manage Apps page supports three view modes: "}
                        <span className="doc-term">
                        App Tile View
                        </span>
                        {" (card-based grid), "}
                        <span className="doc-term">
                        App List View
                        </span>
                        {" (tabular list), and "}
                        <span className="doc-term">
                        App Catalog
                        </span>
                        {" (preloaded applications for quick setup)."}
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        Adding Apps from Catalog
                      </h4>
                      {" "}
                      <ol className="styled-list-num">
                        {" "}
                        <li>
                        {"Navigate to "}
                        <span className="doc-term">
                        {"ManageIT > Manage Apps"}
                        </span>
                        {" and select "}
                        <span className="doc-term">
                        App Catalog
                        </span>
                        .
                        </li>
                        {" "}
                        <li>
                        Select the desired application, then click “Add Selected Apps.”
                        </li>
                        {" "}
                        <li>
                        Edit the app details after adding to connect and monitor.
                        </li>
                        {" "}
                      </ol>
                      {" "}
                      <div className="note-box">
                        <span className="doc-term">
                        Requirements:
                        </span>
                        {" App must be active, valid MP selected, and valid working credentials provided."}
                      </div>
                      {" "}
                      <h4 className="doc-title-minor">
                        Creating Custom Apps
                      </h4>
                      {" "}
                      <ol className="styled-list-num">
                        {" "}
                        <li>
                        {"Click the "}
                        <span className="doc-term">
                        +
                        </span>
                        {" (plus) button on the Manage Apps page."}
                        </li>
                        {" "}
                        <li>
                        Enter all Application section details.
                        </li>
                        {" "}
                        <li>
                        Set the Home Page URL to the URL of the page after successful login.
                        </li>
                        {" "}
                        <li>
                        Mark the “Is Active” checkbox (app is only monitored when checked).
                        </li>
                        {" "}
                      </ol>
                      {" "}
                      <p>
                        Scout uses Selenium scripting language for Experience monitoring.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        {"Authentication & Web Elements"}
                      </h4>
                      <p>
                        The Authentication section is only visible for catalog apps. Enter valid credentials (validates the site is active). Use “Show Advance Setting” to modify Web Elements. Scout supports HTML elements only. Use “Test AutoLogin” to validate — success reads “Login test successful.”
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="manage-other">
                      {" "}
                      <h3 className="doc-title-major">
                        ManageIT — Additional Pages
                      </h3>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.2 Manage MPs
                      </h4>
                      <p>
                        Management Packs (MPs) are configuration templates that define monitoring rules for specific technologies.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.3 Manage Alert Policies
                      </h4>
                      <p>
                        Alert policies define the rules and thresholds that trigger alerts. Displays all configured Alert Group Policies (AGPs).
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.4 Manage Policies
                      </h4>
                      <p>
                        Handles AppNeta monitoring policy configuration displayed as cards.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.5 Manage Policy Groups
                      </h4>
                      <p>
                        Organize related monitoring policies together in hierarchical groups.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.6 Manage Services
                      </h4>
                      <p>
                        Configured services as cards representing logical groupings of monitored resources.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.7 Manage Entities
                      </h4>
                      <p>
                        View all entity collections — the fundamental monitored objects within Scout.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.8 Manage Schedules
                      </h4>
                      <p>
                        Configure monitoring schedules with daily, weekly, and custom scheduling patterns.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.9 Manage Tags
                      </h4>
                      <p>
                        Flexible labeling system for organizing monitored resources with “Applied On” associations.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.10 Manage Sources
                      </h4>
                      <p>
                        Data source integrations: AppNeta, AWS, O2 (Broadcom DX). Includes Source Catalog, Manage APIs, and Manage Workflow.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        5.11 Configure Collector
                      </h4>
                      <p>
                        Setup for the generic data collector agent with Client ID, Display Name, Location, and Account Registration Token.
                      </p>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="recodeit">
                      {" "}
                      <h2 className="doc-title-major">
                        6. RecodeIT
                      </h2>
                      {" "}
                      <p className="lead">
                        Tools for tracking and managing application modernization initiatives, including legacy-to-modern technology migrations.
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        6.1 Dashboard (Portfolio Summary)
                      </h3>
                      <p>
                        Portfolio summary with KPI cards and applications overview table.
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        6.2 Application Portfolio
                      </h3>
                      <p>
                        Individual modernization project cards showing source technology, target technology (e.g., COBOL to Java), migration status, and key project details.
                      </p>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="learnit">
                      {" "}
                      <h2 className="doc-title-major">
                        7. LearnIT
                      </h2>
                      {" "}
                      <p className="lead">
                        {"LearnIT is the portal's learning and support hub, providing guided tours, documentation, RI² Score reference information, and support ticket management."}
                      </p>
                      {" "}
                      <div className="card-stack">
                        {" "}
                        <div className="card info-card">
                        <div className="card-body">
                        <p className="card-mini-title">
                        7.1 Quick Tour
                        </p>
                        <p>
                        Interactive tutorial overlay that guides new users through key features and navigation. Recommended for all new users.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="card info-card">
                        <div className="card-body">
                        <p className="card-mini-title">
                        7.2 Get Started
                        </p>
                        <p>
                        Three setup cards walk you through initial configuration: connect data sources, configure monitoring, and set up dashboards.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="card info-card">
                        <div className="card-body">
                        <p className="card-mini-title">
                        7.3 Help
                        </p>
                        <p>
                        Three top-level sections: Getting Started (User Guide + Account Guide), Support (live chat), and FAQs (four categories).
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="card info-card">
                        <div className="card-body">
                        <p className="card-mini-title">
                        7.4 What is RI²?
                        </p>
                        <p>
                        Comprehensive infographic explaining the RI² Score. See the RI² Score Reference section for the detailed breakdown of all 13 deduction buckets.
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="card info-card">
                        <div className="card-body">
                        <p className="card-mini-title">
                        7.5 Support Ticket
                        </p>
                        <p>
                        Submit new support requests and track existing issues via the Support Ticket History table.
                        </p>
                        </div>
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="help-docs">
                      {" "}
                      <h3 className="doc-title-major">
                        {"7.3 Help & Documentation"}
                      </h3>
                      {" "}
                      <h4 className="doc-title-minor">
                        Getting Started
                      </h4>
                      {" "}
                      <h5>
                        User Guide
                      </h5>
                      {" "}
                      <ul className="styled-list">
                        {" "}
                        <li>
                        MonitorIT Overview
                        </li>
                        {" "}
                        <li>
                        Universal MonitorIT Overview
                        </li>
                        {" "}
                        <li>
                        Alerts Overview
                        </li>
                        {" "}
                        <li>
                        Alerts Summary Overview
                        </li>
                        {" "}
                        <li>
                        My Dashboard Overview
                        </li>
                        {" "}
                        <li>
                        Identifying Web Elements
                        </li>
                        {" "}
                        <li>
                        Manage Apps Overview
                        </li>
                        {" "}
                        <li>
                        Manage Monitoring Points
                        </li>
                        {" "}
                        <li>
                        Manage Alert Policy
                        </li>
                        {" "}
                        <li>
                        Slack Webhook
                        </li>
                        {" "}
                        <li>
                        Google Chat Webhook
                        </li>
                        {" "}
                      </ul>
                      {" "}
                      <h5>
                        Account Guide
                      </h5>
                      {" "}
                      <ul className="styled-list">
                        {" "}
                        <li>
                        User Profile
                        </li>
                        {" "}
                        <li>
                        Manage User
                        </li>
                        {" "}
                        <li>
                        Manage Account
                        </li>
                        {" "}
                        <li>
                        Change Password
                        </li>
                        {" "}
                      </ul>
                      {" "}
                      <h4 className="doc-title-minor">
                        Support
                      </h4>
                      <p>
                        Live chat access with the Scout support team.
                      </p>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="agi">
                      {" "}
                      <h2 className="doc-title-major">
                        8. AGI
                      </h2>
                      {" "}
                      <p className="lead">
                        {"Comprehensive management of Scout's AI agent infrastructure: monitoring performance, creating custom agents, managing knowledge bases, configuring models, and testing behavior."}
                      </p>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        Page
                        </th>
                        <th>
                        Description
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        AI Dashboard
                        </span>
                        </td>
                        <td>
                        Real-time AI agent monitoring with KPI cards (Average Latency, Total Requests, Error Rate, Active AI Agents).
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Agentics
                        </span>
                        </td>
                        <td>
                        Manages all AI agents with Bedrock Agents and Oracle Agents tabs. Grid/list view, search, Create New Agent.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        The Oracle™
                        </span>
                        </td>
                        <td>
                        No-code agent builder through a conversational interface. Includes custom avatar selection.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Agent Metrics
                        </span>
                        </td>
                        <td>
                        Detailed performance analytics: Agent Name, Metric Name, Metric Value.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Agent Alerts
                        </span>
                        </td>
                        <td>
                        Alerts triggered by performance thresholds with Create Alarm feature.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Alerts Configuration
                        </span>
                        </td>
                        <td>
                        Manages alarm rules: agent/model, alarm name, condition type, threshold value.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Agent Logs
                        </span>
                        </td>
                        <td>
                        Detailed activity logs with expandable JSON rows and pagination.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        AGI History
                        </span>
                        </td>
                        <td>
                        Complete audit trail: Agent Name, Input Question, Response, Response Time.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Test Agent
                        </span>
                        </td>
                        <td>
                        Sandbox for testing agent behavior with chat interface.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Knowledgebase
                        </span>
                        </td>
                        <td>
                        Knowledge repository cards: name, ID, status, dates, description.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Model Configuration
                        </span>
                        </td>
                        <td>
                        Foundation model management: Anthropic (Claude), Meta (Llama), Amazon (Nova).
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="agi-dashboard">
                      {" "}
                      <h3 className="doc-title-major">
                        8.1 AI Dashboard
                      </h3>
                      {" "}
                      <p>
                        <em>
                        Scout Monitor — Real-time AI agent monitoring dashboard
                        </em>
                      </p>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        KPI
                        </th>
                        <th>
                        Description
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Average Latency
                        </span>
                        </td>
                        <td>
                        Mean response time across all active agents
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Total Requests
                        </span>
                        </td>
                        <td>
                        Cumulative number of agent invocations
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Error Rate
                        </span>
                        </td>
                        <td>
                        Percentage of failed agent requests with health indicator
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Active AI Agents
                        </span>
                        </td>
                        <td>
                        Count of active vs. total agents, with inactive agent warnings
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                      <p>
                        {"Below the KPI cards, the "}
                        <span className="doc-term">
                        Model Performance Comparison
                        </span>
                        {" section displays individual agent performance cards with status, TTFT, Token Ratio, Total Time, and Efficiency Score."}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="oracle">
                      {" "}
                      <h3 className="doc-title-major">
                        8.3 The Oracle™
                      </h3>
                      {" "}
                      <p>
                        <em>
                        Agentic Creator of Custom Agents
                        </em>
                      </p>
                      {" "}
                      <p>
                        No-code agent builder through a conversational interface. Describe your agent idea in the chat, and The Oracle guides you through defining purpose, capabilities, and configuration. Includes custom avatar selection.
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        8.2 Agentics
                      </h3>
                      <p>
                        {"Manages all AI agents with two tabs: "}
                        <span className="doc-term">
                        Bedrock Agents
                        </span>
                        {" (Amazon Bedrock agents with name, ID, status, model ARN, AI2 Score) and "}
                        <span className="doc-term">
                        Oracle Agents
                        </span>
                        {" (custom agents from The Oracle builder). Supports grid/list view, search, and Create New Agent."}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="agi-management">
                      {" "}
                      <h3 className="doc-title-major">
                        AGI — Agent Management
                      </h3>
                      {" "}
                      <h4 className="doc-title-minor">
                        8.4 Agent Metrics
                      </h4>
                      <p>
                        Detailed performance analytics: Agent Name, Metric Name, Metric Value. Searchable and filterable.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        8.5 Agent Alerts
                      </h4>
                      <p>
                        Alerts triggered by performance thresholds: Agent Name, Alarm Name, State, Metric, Description, Threshold, State Reason, Last Updated, Actions. Use Create Alarm for new conditions.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        8.6 Alerts Configuration
                      </h4>
                      <p>
                        Manages alarm rules: agent/model, alarm name, condition type (e.g., GreaterThanThreshold), threshold value. Alarms can be edited, disabled, or deleted.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        8.7 Agent Logs
                      </h4>
                      <p>
                        Detailed activity logs: Agent Name, Timestamp, Message payload (JSON). Expandable rows and paginated.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        8.8 AGI History
                      </h4>
                      <p>
                        Complete audit trail: Agent Name, Input Question, Response, Response Time, Created timestamp.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        8.9 Test Agent
                      </h4>
                      <p>
                        Sandbox for testing agent behavior with a chat interface. Validate responses before production deployment.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        8.10 Knowledgebase
                      </h4>
                      <p>
                        Knowledge repository cards: name, ID, status, dates, description. Use Create Knowledge Base to add repositories.
                      </p>
                      {" "}
                      <h4 className="doc-title-minor">
                        8.11 Model Configuration
                      </h4>
                      <p>
                        Foundation model management. Supports Anthropic (Claude), Meta (Llama), and Amazon (Nova). Use Create New Model to register additional models.
                      </p>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="adminit">
                      {" "}
                      <h2 className="doc-title-major">
                        9. AdminIT
                      </h2>
                      {" "}
                      <p className="lead">
                        System administration capabilities for enterprise accounts, security configuration, audit logging, and platform settings. Restricted to administrator-level users.
                      </p>
                      {" "}
                      <div className="note-box">
                        <span className="doc-term">
                        Note:
                        </span>
                        {" AdminIT features require administrator privileges. Contact your Scout administrator if you need access."}
                      </div>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        Page
                        </th>
                        <th>
                        Description
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Enterprise Accounts
                        </span>
                        </td>
                        <td>
                        Manages all customer accounts: Account Version, Company Name, Account ID, Plan Name, Email, contact info, enable/disable toggle.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Error Logs
                        </span>
                        </td>
                        <td>
                        Searchable table: API URL, HTTP Code, HTTP Status, API Response body, AppNeta Org. ID, Error Occurred On.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        AI History
                        </span>
                        </td>
                        <td>
                        Audit log of AI interactions: User Question, AI Answer, Date Created, Response Time, Critic Level.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Agent Reinforcement
                        </span>
                        </td>
                        <td>
                        Agent learning and improvement. Two tabs: Daily Remediations and History.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        User Activity Log
                        </span>
                        </td>
                        <td>
                        Tracks all user actions with user selector dropdown.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        RI² Configurations
                        </span>
                        </td>
                        <td>
                        Customize RI² Score settings per account.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        SSO Configuration
                        </span>
                        </td>
                        <td>
                        SAML 2.0 Single Sign-On setup.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Token Management
                        </span>
                        </td>
                        <td>
                        API access token administration.
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="sso-config">
                      {" "}
                      <h3 className="doc-title-major">
                        9.7 SSO Configuration
                      </h3>
                      {" "}
                      <p>
                        SAML 2.0 Single Sign-On configuration:
                      </p>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        Field
                        </th>
                        <th>
                        Description
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        SSO Enabled
                        </span>
                        </td>
                        <td>
                        Toggle to enable/disable SSO.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Issuer
                        </span>
                        </td>
                        <td>
                        SAML identity provider issuer URL.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Login URL
                        </span>
                        </td>
                        <td>
                        SAML identity provider login endpoint.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Entity ID
                        </span>
                        </td>
                        <td>
                        Unique service provider identifier.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        ACS URL
                        </span>
                        </td>
                        <td>
                        Assertion Consumer Service URL (
                        <code>
                        api.scoutagentics.com/api/auth/acs
                        </code>
                        ).
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        IdP Certificate
                        </span>
                        </td>
                        <td>
                        {"Identity provider's X.509 signing certificate."}
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Logout URL
                        </span>
                        </td>
                        <td>
                        Optional logout redirect URL.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Map Attributes
                        </span>
                        </td>
                        <td>
                        SAML attribute mappings.
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                      <p>
                        {"Use "}
                        <span className="doc-term">
                        Test SAML Login
                        </span>
                        {" to validate configuration before enabling."}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="token-mgmt">
                      <h3 className="doc-title-major">
                        9.8 Token Management
                      </h3>
                      <p>
                        {"API access token administration: Account Name, Description, Status, Created, Expiration, Last Used, Actions. Use "}
                        <span className="doc-term">
                        Create Token
                        </span>
                        {" for new tokens."}
                      </p>
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="rpi-score">
                      {" "}
                      <h2 className="doc-title-major">
                        10. RI² Score; Reference
                      </h2>
                      {" "}
                      <div className="img-placeholder">
                        <img src="/Images/Documentation/reliability-Intelligence-index-archi.webp" alt="RI² Score Architecture" className="img-fluid" />
                        <span className="img-caption">
                        RI² Score Architecture
                        </span>
                      </div>
                      {" "}
                      <p>
                        {"The Reliability Intelligence Index (RI²) Score is Scout's proprietary metric using a thirteen-bucket reliability model that quantifies risk using a unique scale inspired by radiation exposure (Sieverts), with lower values indicating higher resilience."}
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        The 13 RI² Deduction Buckets
                      </h3>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table compact">
                        <thead>
                        <tr>
                        <th>
                        #
                        </th>
                        <th>
                        Bucket
                        </th>
                        <th>
                        Description
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        1
                        </td>
                        <td>
                        <span className="doc-term">
                        Network Wobble
                        </span>
                        </td>
                        <td>
                        Measures network stability and jitter. Tracks packet loss, latency variance, and path inconsistencies.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        2
                        </td>
                        <td>
                        <span className="doc-term">
                        Application Lag
                        </span>
                        </td>
                        <td>
                        Tracks application response delays and processing bottlenecks.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        3
                        </td>
                        <td>
                        <span className="doc-term">
                        Browser Inefficiency
                        </span>
                        </td>
                        <td>
                        Measures client-side performance issues. Tracks DOM rendering delays, JavaScript execution time.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        4
                        </td>
                        <td>
                        <span className="doc-term">
                        Total Path Loss
                        </span>
                        </td>
                        <td>
                        Quantifies end-to-end transaction failures. Monitors dropped connections and lost data packets.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        5
                        </td>
                        <td>
                        <span className="doc-term">
                        Method Instability
                        </span>
                        </td>
                        <td>
                        Tracks API and method-level reliability issues. Monitors function call failures.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        6
                        </td>
                        <td>
                        <span className="doc-term">
                        System Log Chatter
                        </span>
                        </td>
                        <td>
                        Measures abnormal system logging activity. Tracks excessive log generation and warning spikes.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        7
                        </td>
                        <td>
                        <span className="doc-term">
                        Transit Latency
                        </span>
                        </td>
                        <td>
                        Quantifies end-to-end network delays across network hops and geographic distances.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        8
                        </td>
                        <td>
                        <span className="doc-term">
                        Infrastructure Index
                        </span>
                        </td>
                        <td>
                        Measures overall infrastructure health. Tracks hardware reliability and virtualization efficiency.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        9
                        </td>
                        <td>
                        <span className="doc-term">
                        OS Reach Index
                        </span>
                        </td>
                        <td>
                        Monitors operating system accessibility and reachability.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        10
                        </td>
                        <td>
                        <span className="doc-term">
                        OS Error Index
                        </span>
                        </td>
                        <td>
                        Captures OS-level errors and exceptions. Monitors kernel errors and system crashes.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        11
                        </td>
                        <td>
                        <span className="doc-term">
                        Applog Chatter
                        </span>
                        </td>
                        <td>
                        Monitors application log volume and anomalies.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        12
                        </td>
                        <td>
                        <span className="doc-term">
                        Experience Failures
                        </span>
                        </td>
                        <td>
                        Captures user-facing errors and degraded experiences.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        13
                        </td>
                        <td>
                        <span className="doc-term">
                        Experience Degradation
                        </span>
                        </td>
                        <td>
                        Aggregates alerts and incidents across multiple domains.
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                      <h3 className="doc-title-minor">
                        Composite Score: Reliability
                      </h3>
                      {" "}
                      <p>
                        The Reliability Intelligence Index (RI²) begins at 100 points; each bucket is evaluated in real-time and points are deducted proportionally when thresholds are exceeded. Moving averages (10-day, 30-day, 50-day, 100-day) are used by AI agents to identify trends and forecast changes.
                      </p>
                      {" "}
                      <div className="tip-box">
                        <span className="doc-term">
                        Tip:
                        </span>
                        {" Use "}
                        <span className="doc-term">
                        {"AdminIT > RI² Configurations"}
                        </span>
                        {" to customize thresholds and weights. Use "}
                        <span className="doc-term">
                        {"LearnIT > What is RI²?"}
                        </span>
                        {" for the visual infographic."}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="user-types">
                      {" "}
                      <h2 className="doc-title-major">
                        {"User Types & Permissions"}
                      </h2>
                      {" "}
                      <div className="img-placeholder">
                        <img src="/Images/Documentation/img7.png" alt="User Types and Permissions" className="img-fluid" />
                        <span className="img-caption">
                        User Types and Permissions
                        </span>
                      </div>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        User Type
                        </th>
                        <th>
                        Access Level
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Admin Users
                        </span>
                        </td>
                        <td>
                        Full access to add users, adjust permissions, add applications, upgrade plan, and manage billing information.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Power Users
                        </span>
                        </td>
                        <td>
                        Can add applications, locations, and alerts. Cannot change user permissions, upgrade plan, or manage billing information.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Restricted Users
                        </span>
                        </td>
                        <td>
                        Limited view-only access to the portal.
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="navigation-arch">
                      {" "}
                      <h2 className="doc-title-major">
                        Navigation Architecture
                      </h2>
                      {" "}
                      <div className="img-placeholder">
                        <img src="/Images/Documentation/scout-portal-archi.webp" alt="Portal Navigation Architecture" className="img-fluid" />
                        <span className="img-caption">
                        Portal Navigation Architecture
                        </span>
                      </div>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        Section
                        </th>
                        <th>
                        Pages
                        </th>
                        <th>
                        Description
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        MonitorIT
                        </span>
                        </td>
                        <td>
                        5
                        </td>
                        <td>
                        Infrastructure monitoring, RI² scores, alerts, and dashboards
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        AnalyzeIT
                        </span>
                        </td>
                        <td>
                        8
                        </td>
                        <td>
                        AI-powered analytics agents
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        ManageIT
                        </span>
                        </td>
                        <td>
                        11
                        </td>
                        <td>
                        Application, service, entity, policy, and data source management
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        RecodeIT
                        </span>
                        </td>
                        <td>
                        2
                        </td>
                        <td>
                        Application portfolio recoding tracking
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        LearnIT
                        </span>
                        </td>
                        <td>
                        5
                        </td>
                        <td>
                        Guided tour, help documentation, RI² reference, and support tickets
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        AGI
                        </span>
                        </td>
                        <td>
                        11
                        </td>
                        <td>
                        AI agent management, testing, knowledge bases, and model configuration
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        AdminIT
                        </span>
                        </td>
                        <td>
                        8
                        </td>
                        <td>
                        Enterprise accounts, SSO, tokens, error logs, and user activity
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="alert-policies">
                      {" "}
                      <h2 className="doc-title-major">
                        11.1 Alert Global Policies (AGP)
                      </h2>
                      {" "}
                      <div className="img-placeholder">
                        <img src="/Images/Documentation/img8.png" alt="Alert Global Policies" className="img-fluid" />
                        <span className="img-caption">
                        Alert Global Policies Architecture
                        </span>
                      </div>
                      {" "}
                      <h3 className="doc-title-minor">
                        Managing AGPs
                      </h3>
                      {" "}
                      <ul className="styled-list">
                        {" "}
                        <li>
                        All AGPs are listed on the management screen.
                        </li>
                        {" "}
                        <li>
                        Delete an AGP via the trash icon.
                        </li>
                        {" "}
                        <li>
                        Click an AGP name to modify its details.
                        </li>
                        {" "}
                        <li>
                        Use “Create Alert Global Policy” to add a new AGP.
                        </li>
                        {" "}
                      </ul>
                      {" "}
                      <h3 className="doc-title-minor">
                        Creating a New AGP
                      </h3>
                      {" "}
                      <ol className="styled-list-num">
                        {" "}
                        <li>
                        Enter an AGP Name and Description.
                        </li>
                        {" "}
                        <li>
                        Add at least one Alert Monitor Setting.
                        </li>
                        {" "}
                        <li>
                        Set caution and danger thresholds for monitoring types (Data Loss, Data Jitter, Latency).
                        </li>
                        {" "}
                        <li>
                        Set the email recipient for alert notifications.
                        </li>
                        {" "}
                      </ol>
                      {" "}
                      <div className="note-box">
                        <span className="doc-term">
                        Note:
                        </span>
                        {" You cannot have two alerts with the same Alert Monitor Type."}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="slack-webhook">
                      {" "}
                      <h2 className="doc-title-major">
                        11.2 Slack Webhook Integration
                      </h2>
                      {" "}
                      <p>
                        Scout supports Slack webhook integration for alert notifications.
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        Step 1: Create Slack Channel
                      </h3>
                      <p>
                        Create a dedicated Slack channel for receiving Scout webhook messages.
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        Step 2: Create Slack Developer App
                      </h3>
                      <p>
                        {"Go to "}
                        <code>
                        https://api.slack.com/apps
                        </code>
                        {" and log in. Click “Create New App” then “From scratch.” Name the app and select the correct workspace."}
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        Step 3: Create Webhook and Link to Channel
                      </h3>
                      <p>
                        Click “Incoming Webhooks” in the app settings. Turn on Incoming Webhooks. Click “Add new Webhook to Workspace.” Select the channel and click “Allow.”
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        Step 4: Copy Webhook URL
                      </h3>
                      <p>
                        Copy the Webhook URL and paste it into the Scout alert notification configuration to enable Slack notifications.
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className="doc-content-section" id="web-elements">
                      {" "}
                      <h2 className="doc-title-major">
                        11.3 Identifying Web Elements
                      </h2>
                      {" "}
                      <p>
                        When configuring custom application monitoring, you may need to identify web elements for login automation.
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        Using Chrome Inspect
                      </h3>
                      {" "}
                      <ol className="styled-list-num">
                        {" "}
                        <li>
                        Navigate to the target page.
                        </li>
                        {" "}
                        <li>
                        Right-click on the element and click “Inspect.”
                        </li>
                        {" "}
                        <li>
                        The Elements tab shows the highlighted HTML.
                        </li>
                        {" "}
                      </ol>
                      {" "}
                      <h3 className="doc-title-minor">
                        Locator Types
                      </h3>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        Locator Type
                        </th>
                        <th>
                        Description
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        ID Locator
                        </span>
                        </td>
                        <td>
                        Uses the “id” attribute (best choice). Warning: long number IDs are typically dynamic.
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Name Locator
                        </span>
                        </td>
                        <td>
                        {"Uses the “name” attribute. Syntax: "}
                        <code>
                        {"name=\"element-name\""}
                        </code>
                        .
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Class Locator
                        </span>
                        </td>
                        <td>
                        Uses the “class” attribute. Pick the unique class value.
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                      <h3 className="doc-title-minor">
                        Web Element Input Types
                      </h3>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        Element
                        </th>
                        <th>
                        Input Type
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        Buttons
                        </td>
                        <td>
                        Click
                        </td>
                        </tr>
                        <tr>
                        <td>
                        Hyperlinks
                        </td>
                        <td>
                        Click
                        </td>
                        </tr>
                        <tr>
                        <td>
                        Text boxes
                        </td>
                        <td>
                        Text
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="faq">
                      {" "}
                      <h2 className="doc-title-major">
                        12. FAQ Reference
                      </h2>
                      {" "}
                      <p>
                        Frequently asked questions organized into four categories.
                      </p>
                      {" "}
                      <h3 className="doc-title-minor">
                        Basic
                      </h3>
                      {" "}
                      <div className="faq-list accordion" id="faqBasic">
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Advantages of Scout?
                        </summary>
                        <p>
                        {"1) Affordable cloud intelligence, 2) Executive Dashboard & Analytics, 3) Fast Setup, 4) Critical Cloud Monitoring, 5) Unified Observability, 6) SLA Protection."}
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Can I white label my Scout account?
                        </summary>
                        <p>
                        {"Yes, with Scout's enterprise pack."}
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How can I buy more virtual monitoring points?
                        </summary>
                        <p>
                        Upgrade your subscription at any time. Navigate to the Manage Account screen and enter the number of additional virtual monitoring points.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How can I buy hardware?
                        </summary>
                        <p>
                        Upgrade your subscription at any time. Navigate to the Manage Account screen and enter the number of additional hardware monitoring points.
                        </p>
                        </details>
                        {" "}
                      </div>
                      {" "}
                      <h3 className="doc-title-minor">
                        Dashboard
                      </h3>
                      {" "}
                      <div className="faq-list">
                        {" "}
                        <details className="faq-item">
                        <summary>
                        What does the red/green status on my dashboard mean?
                        </summary>
                        <p>
                        Red indicates the application or location is not active. Green indicates it is active.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How long will it take to start seeing results?
                        </summary>
                        <p>
                        You should see results on the Monitoring States screen five minutes after adding an application.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        What do the numbers mean on the status dashboard?
                        </summary>
                        <p>
                        Latency and data loss for measured applications are used as KPIs to indicate performance.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        {"What is the 'RI² Score' on the dashboard?"}
                        </summary>
                        <p>
                        A proprietary scoring formula calculated in real time to show how resilient a service is.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Can I display dashboards in all support centers without extra cost?
                        </summary>
                        <p>
                        {"Yes, according to your number of users agreement with A&I."}
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Can I add my own monitoring data to the dashboards?
                        </summary>
                        <p>
                        Yes, the enterprise pack allows users to integrate their own monitoring data and include it in the RI² Score.
                        </p>
                        </details>
                        {" "}
                      </div>
                      {" "}
                      <h3 className="doc-title-minor">
                        Monitoring
                      </h3>
                      {" "}
                      <div className="faq-list">
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Is Scout just synthetic monitoring of websites?
                        </summary>
                        <p>
                        No. Scout uses both active and passive network monitoring to create synthetic traffic, marrying network performance with application performance in real time.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How are alerts configured?
                        </summary>
                        <p>
                        Create an Alert Global Policy with monitoring types (Data Loss, Data Jitter, Latency), set caution and danger thresholds, and set email recipients.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Can Scout work through a VPN?
                        </summary>
                        <p>
                        Yes, synthetic monitoring follows network paths just like your users do.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How can Scout see networks outside my control?
                        </summary>
                        <p>
                        Synthetic/active monitoring provides visibility into any network or web application your users can reach.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Can Scout measure Wi-Fi performance?
                        </summary>
                        <p>
                        Yes, hardware options support Wi-Fi monitoring. Virtual monitoring points do not.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Does Scout work with SD-WAN / VoIP / Multi-Cloud / VDI?
                        </summary>
                        <p>
                        Yes, synthetic monitoring traverses experiences and emulates end-user interactions across all networks, clouds, and systems.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        What is MTTR / MTTI?
                        </summary>
                        <p>
                        Mean Time to Resolution / Mean Time to Innocence. Scout reduces troubleshooting from days/hours to minutes.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How much network impact does Scout have?
                        </summary>
                        <p>
                        Extremely lightweight with minimal network load.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Can I integrate with ServiceNow?
                        </summary>
                        <p>
                        Yes, the enterprise pack enables ServiceNow integration and monitoring.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How can Scout be used for Observability?
                        </summary>
                        <p>
                        Observability consultants use Scout with the reliability score to improve overall observability.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Can I record custom routes through my application?
                        </summary>
                        <p>
                        Yes, upgrade options enable custom path monitoring.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Can I write selenium scripts?
                        </summary>
                        <p>
                        Currently users cannot write scripts directly. Scout generates scripts based on web elements.
                        </p>
                        </details>
                        {" "}
                      </div>
                      {" "}
                      <h3 className="doc-title-minor">
                        {"Applications & Account"}
                      </h3>
                      {" "}
                      <div className="faq-list">
                        {" "}
                        <details className="faq-item">
                        <summary>
                        {"My app isn't in the App Catalog. How do I add it?"}
                        </summary>
                        <p>
                        {"Click ManageIT > Manage Apps, click the + (plus) button, and add the app details."}
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        What are the different user types?
                        </summary>
                        <p>
                        Admin Users (full access), Power Users (apps/alerts but not billing/permissions), Restricted Users (view-only).
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        Can I update my email address?
                        </summary>
                        <p>
                        No, email addresses cannot be updated.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How can I change my billing cycle date?
                        </summary>
                        <p>
                        Contact support@scoutitai.com.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How can I change my plan?
                        </summary>
                        <p>
                        Contact support@scoutitai.com directly.
                        </p>
                        </details>
                        {" "}
                        <details className="faq-item">
                        <summary>
                        How can I update my credit card information?
                        </summary>
                        <p>
                        Contact support@scoutitai.com directly.
                        </p>
                        </details>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="glossary">
                      {" "}
                      <h2 className="doc-title-major">
                        Glossary
                      </h2>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        Term
                        </th>
                        <th>
                        Definition
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        AGI
                        </span>
                        </td>
                        <td>
                        {"Artificial General Intelligence — Scout's AI agent management section"}
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        ACS URL
                        </span>
                        </td>
                        <td>
                        Assertion Consumer Service URL — SAML endpoint for SSO authentication
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        AGP
                        </span>
                        </td>
                        <td>
                        Alert Global Policy — Defines alerting rules for monitored resources
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        AI2 Score
                        </span>
                        </td>
                        <td>
                        Agent Intelligence Index — Performance and accuracy rating for AI agents
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        Bishop
                        </span>
                        </td>
                        <td>
                        {"Scout's built-in AI assistant accessible from the header"}
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        DMAIC
                        </span>
                        </td>
                        <td>
                        Define, Measure, Analyze, Improve, Control — Lean Six Sigma methodology
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        DX-O₂
                        </span>
                        </td>
                        <td>
                        Broadcom DX Operational Observability platform
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        EMA
                        </span>
                        </td>
                        <td>
                        Exponential Moving Average — Statistical technique for trend analysis
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        IdP
                        </span>
                        </td>
                        <td>
                        Identity Provider — External authentication service for SSO
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        MP
                        </span>
                        </td>
                        <td>
                        Management Pack — Configuration template for monitoring rules
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        MTTI
                        </span>
                        </td>
                        <td>
                        Mean Time to Innocence — Time to isolate root cause and clear components
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        MTTR
                        </span>
                        </td>
                        <td>
                        Mean Time to Resolution — Average time to resolve an incident
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        RI² Score
                        </span>
                        </td>
                        <td>
                        Reliability Intelligence Index — 13-bucket proprietary performance metric (Patent Pending)
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        SAML
                        </span>
                        </td>
                        <td>
                        Security Assertion Markup Language — Standard for SSO authentication
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        TTFT
                        </span>
                        </td>
                        <td>
                        Time to First Token — AI model response latency measurement
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="page-index">
                      {" "}
                      <h2 className="doc-title-major">
                        Appendix A: Complete Page Index
                      </h2>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table compact">
                        <thead>
                        <tr>
                        <th>
                        Section
                        </th>
                        <th>
                        Page
                        </th>
                        <th>
                        URL Path
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        MonitorIT
                        </td>
                        <td>
                        My Cloud
                        </td>
                        <td>
                        <code>
                        /home/monitorit/my-cloud
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        MonitorIT
                        </td>
                        <td>
                        My Observability
                        </td>
                        <td>
                        <code>
                        /home/monitorit/my-observability
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        MonitorIT
                        </td>
                        <td>
                        My Alerts
                        </td>
                        <td>
                        <code>
                        /home/monitorit/my-alerts
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        MonitorIT
                        </td>
                        <td>
                        My Alerts Summary
                        </td>
                        <td>
                        <code>
                        /home/monitorit/my-alerts-summary
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        MonitorIT
                        </td>
                        <td>
                        My Dashboard
                        </td>
                        <td>
                        <code>
                        /home/monitorit/my-dashboard
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AnalyzeIT
                        </td>
                        <td>
                        Agentic Workforces
                        </td>
                        <td>
                        <code>
                        /home/analyzeIT/agentic-workforces
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AnalyzeIT
                        </td>
                        <td>
                        The Drifter
                        </td>
                        <td>
                        <code>
                        /home/analyzeIT/drifter
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AnalyzeIT
                        </td>
                        <td>
                        The Trender
                        </td>
                        <td>
                        <code>
                        /home/analyzeIT/trender
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AnalyzeIT
                        </td>
                        <td>
                        The Blender
                        </td>
                        <td>
                        <code>
                        /home/analyzeIT/blender
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AnalyzeIT
                        </td>
                        <td>
                        The Predictor
                        </td>
                        <td>
                        <code>
                        /home/analyzeIT/predictor
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AnalyzeIT
                        </td>
                        <td>
                        The Situation
                        </td>
                        <td>
                        <code>
                        /home/analyzeIT/situation
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AnalyzeIT
                        </td>
                        <td>
                        The Prophet
                        </td>
                        <td>
                        <code>
                        /home/analyzeIT/prophet
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AnalyzeIT
                        </td>
                        <td>
                        The Surveyor
                        </td>
                        <td>
                        <code>
                        /home/analyzeIT/surveyor
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage Apps
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-apps
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage MPs
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-mps
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage Alert Policies
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-alert-policies
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage Policies
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-policies
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage Policy Groups
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-policy-groups
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage Services
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-services
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage Entities
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-entities
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage Schedules
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-schedules
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage Tags
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-tags
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Manage Sources
                        </td>
                        <td>
                        <code>
                        /home/manageit/manage-sources
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        ManageIT
                        </td>
                        <td>
                        Configure Collector
                        </td>
                        <td>
                        <code>
                        /home/manageit/configure-collector
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        RecodeIT
                        </td>
                        <td>
                        Dashboard
                        </td>
                        <td>
                        <code>
                        /home/recodeIT/dashboard
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        RecodeIT
                        </td>
                        <td>
                        Application Portfolio
                        </td>
                        <td>
                        <code>
                        /home/recodeIT/application-portfolio
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        LearnIT
                        </td>
                        <td>
                        Quick Tour
                        </td>
                        <td>
                        <em>
                        (tutorial overlay)
                        </em>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        LearnIT
                        </td>
                        <td>
                        Get Started
                        </td>
                        <td>
                        <code>
                        /home/learnIT/get-started
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        LearnIT
                        </td>
                        <td>
                        Help
                        </td>
                        <td>
                        <code>
                        /home/learnIT/help
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        LearnIT
                        </td>
                        <td>
                        {"What is "}
                        <span className="doc-term">
                        RI²
                        </span>
                        ?
                        </td>
                        <td>
                        <code>
                        /home/learnIT/what-is-ri2
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        LearnIT
                        </td>
                        <td>
                        Support Ticket
                        </td>
                        <td>
                        <code>
                        /home/learnIT/support-ticket
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        AI Dashboard
                        </td>
                        <td>
                        <code>
                        /home/agi/ai-dashboard
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        Agentics
                        </td>
                        <td>
                        <code>
                        /home/agi/agentics
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        The Oracle
                        </td>
                        <td>
                        <code>
                        /home/agi/the-oracle
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        Agent Metrics
                        </td>
                        <td>
                        <code>
                        /home/agi/agent-metrics
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        Agent Alerts
                        </td>
                        <td>
                        <code>
                        /home/agi/agent-alerts
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        Alerts Configuration
                        </td>
                        <td>
                        <code>
                        /home/agi/agent-alerts/custom
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        Agent Logs
                        </td>
                        <td>
                        <code>
                        /home/agi/agent-logs
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        AGI History
                        </td>
                        <td>
                        <code>
                        /home/agi/agi-history
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        Test Agent
                        </td>
                        <td>
                        <code>
                        /home/agi/test-agent
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        Knowledgebase
                        </td>
                        <td>
                        <code>
                        /home/agi/knowledge-bases
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AGI
                        </td>
                        <td>
                        Model Configuration
                        </td>
                        <td>
                        <code>
                        /home/agi/model-configuration
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AdminIT
                        </td>
                        <td>
                        Enterprise Accounts
                        </td>
                        <td>
                        <code>
                        /home/adminit/enterprise
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AdminIT
                        </td>
                        <td>
                        Error Logs
                        </td>
                        <td>
                        <code>
                        /home/adminit/errorlogs
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AdminIT
                        </td>
                        <td>
                        AI History
                        </td>
                        <td>
                        <code>
                        /home/adminit/ai-history
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AdminIT
                        </td>
                        <td>
                        Agent Reinforcement
                        </td>
                        <td>
                        <code>
                        /home/adminit/agent-reinforcement
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AdminIT
                        </td>
                        <td>
                        User Activity Log
                        </td>
                        <td>
                        <code>
                        /home/adminit/user-activity-log
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AdminIT
                        </td>
                        <td>
                        RI² Configurations
                        </td>
                        <td>
                        <code>
                        /home/adminit/ri2-settings
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AdminIT
                        </td>
                        <td>
                        SSO Configuration
                        </td>
                        <td>
                        <code>
                        /home/adminit/sso-configuration
                        </code>
                        </td>
                        </tr>
                        <tr>
                        <td>
                        AdminIT
                        </td>
                        <td>
                        Token Management
                        </td>
                        <td>
                        <code>
                        /home/adminit/token-management
                        </code>
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="release-notes">
                      {" "}
                      <h2 className="doc-title-major">
                        Release Notes History
                      </h2>
                      {" "}
                      <div className="table-responsive">
                        {" "}
                        <table className="doc-table">
                        <thead>
                        <tr>
                        <th>
                        Version
                        </th>
                        <th>
                        Date
                        </th>
                        <th>
                        Changes
                        </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>
                        <span className="doc-term">
                        V1.2.3
                        </span>
                        </td>
                        <td>
                        9/04/2024
                        </td>
                        <td>
                        Quick Tour, Fixed #920 Manage App validation, Added Release Note page
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        V1.2.2
                        </span>
                        </td>
                        <td>
                        8/04/2024
                        </td>
                        <td>
                        Policy agreement popup, support ticket list, login terms/privacy URLs, Prophet for AnalyzeIT
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        V1.2.1
                        </span>
                        </td>
                        <td>
                        04/04/2024
                        </td>
                        <td>
                        {"Hotfix for footer & enterprise account, CSS cleanup, timer fix"}
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        V1.2.0
                        </span>
                        </td>
                        <td>
                        28/03/2024
                        </td>
                        <td>
                        Login success message update, Prophet UI, predictor history, timer fix
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        V1.1.0
                        </span>
                        </td>
                        <td>
                        27/03/2024
                        </td>
                        <td>
                        Trender and Blender functionality, ManageIT access fix for trial/standard plan
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <span className="doc-term">
                        V1.0.0
                        </span>
                        </td>
                        <td>
                        26/03/2024
                        </td>
                        <td>
                        User Onboarding, Profile Settings, Universal, ManageIT, AdminIT, MonitorIT, Plan Access, LearnIT
                        </td>
                        </tr>
                        </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="doc-content-section" id="support">
                      {" "}
                      <h2 className="doc-title-major">
                        {"Support & Contact"}
                      </h2>
                      {" "}
                      <p>
                        {"For additional support, access the portal at "}
                        <code>
                        portal.scoutagentics.com
                        </code>
                        {" and navigate to "}
                        <span className="doc-term">
                        {"LearnIT > Support Ticket"}
                        </span>
                        .
                      </p>
                      {" "}
                      <div className="row g-3 mb-4">
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        Portal
                        </p>
                        <p>
                        portal.scoutagentics.com
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        SOC 2 Trust Report
                        </p>
                        <p>
                        trust.anisolutions.com
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        {"Trademarks & IP"}
                        </p>
                        <p>
                        anisolutions.com/about/legal/IP
                        </p>
                        </div>
                        </div>
                        {" "}
                        <div className="col-md-6">
                        <div className="feature-card h-100">
                        <p className="card-mini-title">
                        Support Email
                        </p>
                        <p>
                        support@scoutagentics.com
                        </p>
                        </div>
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
      </div>
      {" "}
      {" "}
      {" "}
      </main>
      <SiteFooter />
      {" "}
      {" "}
      <div className="sticky-contact-button">
        {" "}
        <button className="sticky-button" data-lx-onclick="openGCalPopup();return false;">
          Book a Demo
        </button>
        {" "}
      </div>
      {" "}
      {" "}
      <div id="gotoTop" className="show" style={{"display":"block"}}>
        <i className="fa-solid fa-arrow-up"></i>
      </div>
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      <noscript dangerouslySetInnerHTML={{ __html: "<iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-NVPV983V\"\n    height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe>" }} />
      {" "}
      {" "}
      <div className="modal fade" id="scrollableModal" tabIndex={-1} aria-labelledby="scrollableModalLabel" aria-hidden="true">
        {" "}
        <div className="modal-dialog modal-dialog-centered modal-lg">
          {" "}
          <div className="modal-content">
            {" "}
            <div className="technology_form">
              {" "}
              <button type="button" className="btn-close" style={{"float":"right"}} data-bs-dismiss="modal" aria-label="Close"></button>
              {" "}
              <div className="form_header text-center">
                {" "}
                <img className="img-reponsive medarchLogo img-fluid mb-3" width="200" height="70" src="/Images/Scout.webp" alt="Scout" itemProp="logo" title="Scout" />
                {" "}
                <p className="form_heading mb-3" style={{"color":"#0C6983","fontWeight":"700"}}>
                  Start your 7-days free Scout trial today!
                </p>
                {" "}
                <p className="trial-note">
                  <img src="/Images/Ad-marketing/check-circle.svg" alt="Check circle icon" aria-hidden="true" />
                  {" No credit card required  "}
                  <img src="/Images/Ad-marketing/check-circle.svg" alt="Check circle icon" aria-hidden="true" />
                  {"  Get up and running in under 5 minutes"}
                </p>
                {" "}
                <p className="form_para">
                  {"Explore on your local environment or sample data "}
                </p>
                {" "}
              </div>
              {" "}
              {" "}
              <HubSpotForm region="na1" portalId="46858200" formId="cff9fb26-c5e0-4dc7-adb4-5802511c4d53" />
              {" "}
              <div className="box-logos mt-3">
                {" "}
                <div className="row justify-content-center align-items-center">
                  {" "}
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    {" "}
                    <img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" className="img-fluid" alt="gdpr logo" />
                    {" "}
                  </div>
                  {" "}
                  <div className="col-3 col-lg-2 col-xl-2 text-center">
                    {" "}
                    <img src="/Images/Ad-marketing/capterra2.svg" className="img-fluid" alt="Capterra award badge" />
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="cta-tag mt-3">
                  {" "}
                  <p className="copyright">
                    ©2025, All Rights Reserved by Scout
                  </p>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <RevealOnScroll auto />
      <LegacyRuntime scripts={scripts} />
    </>
  );
}
