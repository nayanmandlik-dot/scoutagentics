// Redesigned home page (hand-written). Copy lives in data/home.ts, sections in components/home.
import '../../components/ds/scout.css';
import '../../components/home/home.css';
import DemoButton from '../../components/ds/DemoButton';
import Icon from '../../components/ds/Icon';
import { BackToTop, RevealOnScroll } from '../../components/ds/Motion';
import SiteHeader from '../../components/ds/SiteHeader';
import { Challenge, Closing, Faq, Hero, Insights, MissionControl, Pillars, PromiseTheory, Proof, WhyScout } from '../../components/home/HomeSections';
import LegacyRuntime from '../../components/runtime/LegacyRuntime';
import SiteFooter from '../../components/site/SiteFooter';

// Analytics, plus the booking popup shared with every other page.
const scripts = [
  { src: 'https://www.googletagmanager.com/gtag/js?id=G-H7C27QBC71' },
  { src: '/legacy/91f7571782.js' },
  { src: '/legacy/b1dee6c4a0.js' },
  { src: '/legacy/adf4aef123.js' },
  { src: '/JS/offcanvas.js' },
];

export default function Page() {
  return (
    <>
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="author" content="Scout" />
      <meta name="keywords" content="trusted AI, AI controls, AI-powered observability, agentic workflow, autonomous network operations, agentic workflow tool, agentic AI workplace, ai workforce" />
      <title>
        {"Governing AI Agents | Governance & Observability"}
      </title>
      <meta name="title" content={"Governing AI Agents | Governance & Observability"} />
      <meta name="description" content="Governing AI agents with real-time governance and observability. Scout helps enterprises monitor AI agents, reduce risks, and run AI workflows confidently." />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Scout Agentics" />
      <meta property="og:url" content="https://www.scoutagentics.com/" />
      <meta property="og:title" content={"Governing AI Agents | Governance & Observability"} />
      <meta property="og:description" content="Governing AI agents with real-time governance and observability. Scout helps enterprises monitor AI agents, reduce risks, and run AI workflows confidently." />
      <meta property="og:image" content="https://www.scoutagentics.com/Images/agentstudio.webp" />
      <meta property="og:image:width" content="579" />
      <meta property="og:image:height" content="495" />
      <meta property="og:image:type" content="image/webp" />
      <meta property="og:image:secure_url" content="https://www.scoutagentics.com/Images/agentstudio.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={"Governing AI Agents | AI Agent Governance & Observability"} />
      <meta name="twitter:description" content="Governing AI agents with real-time governance and observability. Scout helps enterprises monitor AI agents, reduce risks, and run AI workflows confidently." />
      <meta name="twitter:image" content="https://www.scoutagentics.com/Images/agentstudio.webp" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" sizes="96x96" href="/Images/favicon-96x96.png" />
      <link rel="icon" type="image/svg+xml" href="/Images/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/Images/logoforios.png" />
      <link rel="canonical" href="https://www.scoutagentics.com/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"WebSite\",\n  \"@id\": \"https://www.scoutagentics.com/#website\",\n  \"name\": \"Scout Agentics\",\n  \"alternateName\": [\"Scout\", \"scoutagentics.com\"],\n  \"url\": \"https://www.scoutagentics.com/\",\n  \"publisher\": { \"@id\": \"https://www.scoutagentics.com/#organization\" }\n}\n" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"WebPage\",\n  \"@id\": \"https://www.scoutagentics.com/#webpage\",\n  \"url\": \"https://www.scoutagentics.com/\",\n  \"name\": \"Governing AI Agents | Governance & Observability\",\n  \"description\": \"Governing AI agents with real-time governance and observability. Scout helps enterprises monitor AI agents, reduce risks, and run AI workflows confidently.\",\n  \"isPartOf\": { \"@id\": \"https://www.scoutagentics.com/#website\" },\n  \"about\": { \"@id\": \"https://www.scoutagentics.com/#organization\" },\n  \"primaryImageOfPage\": {\n    \"@type\": \"ImageObject\",\n    \"@id\": \"https://www.scoutagentics.com/#primaryimage\",\n    \"url\": \"https://www.scoutagentics.com/Images/agentstudio.webp\",\n    \"contentUrl\": \"https://www.scoutagentics.com/Images/agentstudio.webp\",\n    \"width\": 579,\n    \"height\": 495\n  }\n}\n" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Organization\",\n  \"@id\": \"https://www.scoutagentics.com/#organization\",\n  \"name\": \"Scout Agentics\",\n  \"alternateName\": \"Scout\",\n  \"url\": \"https://www.scoutagentics.com/\",\n  \"logo\": \"https://www.scoutagentics.com/Images/Scout.webp\",\n  \"contactPoint\": {\n    \"@type\": \"ContactPoint\",\n    \"telephone\": \"770-614-8246 ext.1\",\n    \"contactType\": \"customer support\",\n    \"areaServed\": \"US\", \n    \"availableLanguage\": [\"English\"]   \n  },\n  \"sameAs\": [\n    \"https://www.facebook.com/profile.php?id=61563679722770\",\n    \"https://x.com/ScoutITAi_ANI\",\n    \"https://www.youtube.com/@ScoutAgentics\",\n    \"https://www.linkedin.com/company/99357118/\",\n    \"https://www.instagram.com/scoutagentics/\"\n  ]\n}\n" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n    {\n      \"@context\": \"https://schema.org\",\n      \"@type\": \"FAQPage\",\n      \"mainEntity\": [{\n        \"@type\": \"Question\",\n        \"name\": \"What is Scout?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout is a governed agentic platform that helps organizations monitor IT environments, manage AI agents, improve operational reliability, and accelerate their transition to an agentic enterprise.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"What are AI agents in Scout?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout uses specialized AI agents to analyze data, identify issues, provide insights, and support automated workflows across different areas of IT and business operations.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"How does Scout help organizations adopt AI agents?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout helps organizations assess their readiness, identify high-value AI opportunities, build and deploy AI agents, and manage them across the enterprise.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"What is the Reliability Intelligence Index (RI²)?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"RI² is Scout's reliability metric that combines infrastructure and operational data into a unified score, helping teams understand system reliability and identify potential issues.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"What is Mission Control in Scout?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Mission Control provides a centralized environment for using and monitoring AI agents across teams, departments, and business functions.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"How does Scout support AI governance?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout provides governance capabilities, AI controls, oversight, and accountability mechanisms to help organizations operate AI agents in a controlled and responsible way.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"Can Scout integrate with existing IT monitoring tools?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Yes. Scout can work with existing monitoring and observability tools, allowing organizations to use their current infrastructure while adding AI-powered intelligence and automation.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"What is the Agentic Transformation Platform?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Scout's Agentic Transformation Platform provides ready-made AI agents and pre-built enterprise workflows for common IT operations. Users can select a pre-made agent or workflow, provide the required input or evidence, and run the analysis to review the results.\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"How can I get started with Scout?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"You can book a demo with Scout. Our team will reach out, provide a walkthrough, and guide you through the purchase and setup process\"\n        }\n      },{\n        \"@type\": \"Question\",\n        \"name\": \"Is Scout compliant with industry security and data standards?\",\n        \"acceptedAnswer\": {\n          \"@type\": \"Answer\",\n          \"text\": \"Yes. Scout is SOC 2 Type II certified, HIPAA compliant for healthcare-ready deployments, and recognized as an AWS Qualified Software Partner, reflecting its commitment to enterprise-grade security and compliance.\"\n        }\n      }]\n    }\n    " }} />
      <div className="sc">
        <SiteHeader />
        <main className="h-page">
          <Hero />
          <MissionControl />
          <WhyScout />
          <Challenge />
          <PromiseTheory />
          <Pillars />
          <Proof />
          <Insights />
          <Faq />
          <Closing />
        </main>
        <BackToTop><Icon name="up" /></BackToTop>
        <div className="sc-mobile-cta"><DemoButton>Book a Demo</DemoButton></div>
      </div>
      <SiteFooter />
      <RevealOnScroll />
      <noscript dangerouslySetInnerHTML={{ __html: "<iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-NVPV983V\"\n    height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe>" }} />
      <LegacyRuntime scripts={scripts} />
    </>
  );
}
