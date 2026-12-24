import type { Metadata } from 'next';
// Redesigned home page (hand-written). Copy lives in data/home.ts, sections in components/home.
import '../../components/ds/scout.css';
import '../../components/home/home.css';
import DemoButton from '../../components/ds/DemoButton';
import Icon from '../../components/ds/Icon';
import { BackToTop, RevealOnScroll } from '../../components/ds/Motion';
import SiteHeader from '../../components/ds/SiteHeader';
import { Challenge, Closing, Faq, Hero, Insights, MissionControl, Pillars, PromiseTheory, Proof, Recognition, WhyScout } from '../../components/home/HomeSections';
import SiteFooter from '../../components/site/SiteFooter';
import { SCRIPTS } from '../../lib/site-scripts';
import GtmNoScript from '../../components/runtime/GtmNoScript';
import SiteScripts from '../../components/runtime/SiteScripts';

// Analytics, plus the booking popup shared with every other page.

export const metadata: Metadata = {
  title: 'Governing AI Agents | Governance & Observability',
  description: 'Governing AI agents with real-time governance and observability. Scout helps enterprises monitor AI agents, reduce risks, and run AI workflows confidently.',
  keywords: 'trusted AI, AI controls, AI-powered observability, agentic workflow, autonomous network operations, agentic workflow tool, agentic AI workplace, ai workforce',
  robots: 'index, follow, max-image-preview:large',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/' },
  openGraph: {
    title: 'Governing AI Agents | Governance & Observability',
    description: 'Governing AI agents with real-time governance and observability. Scout helps enterprises monitor AI agents, reduce risks, and run AI workflows confidently.',
    url: 'https://www.scoutagentics.com/',
    siteName: 'Scout Agentics',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/agentstudio.webp',
      secureUrl: 'https://www.scoutagentics.com/Images/agentstudio.webp',
      width: 579,
      height: 495,
      type: 'image/webp',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Governing AI Agents | AI Agent Governance & Observability',
    description: 'Governing AI agents with real-time governance and observability. Scout helps enterprises monitor AI agents, reduce risks, and run AI workflows confidently.',
    images: 'https://www.scoutagentics.com/Images/agentstudio.webp',
  },
  other: { title: 'Governing AI Agents | Governance & Observability' },
};

export default function Page() {
  return (
    <>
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
          <Recognition />
          <Challenge />
          <PromiseTheory />
          <Pillars />
          <Insights />
          <Proof />
          <Faq />
          <Closing />
        </main>
        <BackToTop><Icon name="up" /></BackToTop>
        <div className="sc-mobile-cta"><DemoButton>Book a Demo</DemoButton></div>
      </div>
      <SiteFooter />
      <RevealOnScroll />
      <GtmNoScript />
      <SiteScripts scripts={SCRIPTS.home} />
    </>
  );
}
