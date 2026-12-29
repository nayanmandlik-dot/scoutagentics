/*
 * Every case study page, once. Its card on /Case-Studies.html, its breadcrumb, its date and its search-engine data
 * (JSON-LD) are made from here, so a change here reaches all of them. The page's own words (hero title, subtitle,
 * article) and its title and description for search engines (`metadata`) stay in its page.tsx.
 */

type Facts = {
  /** Card title, and the last step of the page's breadcrumb. */
  title: string;
  href: string;
  /** When the page last changed, for search engines (yyyy-mm-dd). Pages without JSON-LD leave it out. */
  updated?: string;
  /**
   * Where this page does not follow the values above. Each one is copied from the live site, which differs in the same
   * way: to correct one, change the live page too, then delete the line here.
   */
  differs?: {
    /** The breadcrumb shown on the page, when it is not `title`. */
    breadcrumb?: string;
    /** JSON-LD values, when they are not the shown breadcrumb, the shown date, or the page's metadata title, description and picture. */
    ld?: { breadcrumb?: string; published?: string; headline?: string; description?: string; image?: string };
  };
};

/** A case study on /Case-Studies.html. */
export type CaseStudy = Facts & {
  image: string;
  imageAlt: string;
  /** Shown on the card and the page, e.g. "Aug 12, 2024"; also the publish date for search engines. */
  date: string;
};

/** A case study page that is not on /Case-Studies.html. */
type Unlisted = Facts & { listed: false; date?: string };

/** Case studies in the order they are listed on /Case-Studies.html. */
export const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'Scaling Intelligent Observability with Scout and Broadcom NetOps',
    image: '/Images/case-studies/Case-study-1-meta.jpg',
    imageAlt: 'Network reliability',
    href: '/Network%20Reliability-Case-study.html',
    date: 'Aug 12, 2024',
    updated: '2026-09-23',
  },
  {
    title: 'Unifying AI and Observability with Scout and Broadcom NetOps at Coty',
    image: '/Images/case-studies/Case-study-2-meta.jpg',
    imageAlt: 'Process efficiency',
    href: '/IT%20Operations-Case-study.html',
    date: 'Aug 12, 2024',
    updated: '2026-09-23',
    differs: { breadcrumb: 'Unifying AI and Observability at Coty' },
  },
  {
    title: 'Optimizing Application Performance for a Financial Services Firm',
    image: '/Images/case-studies/Case-study-3-meta.jpg',
    imageAlt: 'Performance enhancement',
    href: '/Application%20Performance-Case-study.html',
    date: 'Aug 12, 2024',
    updated: '2026-09-23',
    differs: { breadcrumb: 'Transforming Public Safety with Scout and Amazon Bedrock' },
  },
  {
    title: 'Reducing Downtime for a Manufacturing Company',
    image: '/Images/case-studies/Case-study-4-meta.jpg',
    imageAlt: 'Reducing interruptions',
    href: '/SecuringHealthcareCaseStudy.html',
    date: 'Aug 12, 2024',
    updated: '2026-09-23',
    differs: { breadcrumb: 'Securing Healthcare IT with Scout and Amazon Bedrock', ld: { published: '2024-08-20' } },
  },
  {
    title: 'Improving Customer Experience for an E-Commerce Platform',
    image: '/Images/case-studies/Case-study-5-meta.jpg',
    imageAlt: 'Consumers satisfaction',
    href: '/Customer%20Experience-Case-study.html',
    date: 'Aug 12, 2024',
    updated: '2026-09-23',
    differs: { ld: { published: '2024-08-22' } },
  },
  {
    title: 'Accelerating Retail MTTR with Scout and Dynatrace',
    image: '/Images/case-studies/Case-study-6-meta.jpg',
    imageAlt: 'Accelerating Retail MTTR',
    href: '/MTTRScoutITAiCaseStudy.html',
    date: 'Nov 24, 2025',
    updated: '2026-09-23',
    differs: { ld: { published: '2025-11-25' } },
  },
  {
    title: 'Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk',
    image: '/Images/case-studies/Case-study-7-meta.jpg',
    imageAlt: 'Application reliability',
    href: '/EliminatingNOCCaseStudy.html',
    date: 'Dec 3, 2025',
    updated: '2026-09-23',
  },
  {
    title: 'Fortune 200 Reliability with Scout + Broadcom NetOps',
    image: '/Images/case-studies/Case-study-8-meta.jpg',
    imageAlt: 'Fortune 200 Reliability',
    href: '/Fortune200Reliability.html',
    date: 'Dec 19, 2025',
    updated: '2026-09-23',
  },
  {
    title: 'E-Commerce Reliability Across AWS, Azure & GCP',
    image: '/Images/case-studies/Case-study-9-meta.jpg',
    imageAlt: 'E-Commerce Reliability',
    href: '/ECommerceResilienceCaseStudy.html',
    date: 'Jan 8, 2026',
    updated: '2026-09-23',
    differs: { breadcrumb: 'Ensuring Peak‑Season E‑Commerce Resilience with Scout across AWS, Azure & GCP' },
  },
  {
    title: 'Automating Incident Response for Global Logistics with Scout and AppNeta',
    image: '/Images/case-studies/Case-study-10-meta.jpg',
    imageAlt: 'Automating Incident Response for Global Logistics',
    href: '/GlobalLogisticCaseStudy.html',
    date: 'Jan 15, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Reducing Downtime by 45% with Predictive Reliability Analytics',
    image: '/Images/case-studies/RPICaseStudyMetaImage.jpg',
    imageAlt: 'Laptop showing AI-driven reliability and downtime analytics with performance charts and scoring metrics, viewed in a high-tech data center with layered digital network visualizations.',
    href: '/ReliabilityAnalyticsCaseStudy.html',
    date: 'Jan 22, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Transforming Multi-Cloud Visibility for a Global Retail Enterprise',
    image: '/Images/case-studies/metaimagecasestudy2.png',
    imageAlt: 'Transforming Multi-Cloud Visibility for a Global Retail Enterprise',
    href: '/MultiCloudVisibilityCaseStudy.html',
    date: 'Feb 4, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Taking Customer Experience to the Next Level with Reliability Intelligence',
    image: '/Images/case-studies/metaimagecasestudy3.jpg',
    imageAlt: 'Reliability Intelligence',
    href: '/CXReliabilityIntelligenceCaseStudy.html',
    date: 'Feb 19, 2026',
    updated: '2026-09-23',
    differs: { breadcrumb: 'Enhancing Customer Experience Through End-to-End Reliability Intelligence', ld: { description: 'A case study on improving CX using end-to-end reliability intelligence: unified RI² scoring, AI observability insights, and faster, clearer incident decisions.' } },
  },
  {
    title: 'Cutting Monitoring Costs by 30% with a Unified Observability Platform',
    image: '/Images/case-studies/metaimagecasestudy4RPI.jpg',
    imageAlt: 'Unified Observability Platform',
    href: '/unifiedobservabilityplatformcasestudy.html',
    date: 'Feb 19, 2026',
    updated: '2026-09-23',
    differs: { ld: { description: "See how an enterprise cut monitoring spend by 30% and improved IT service reliability using Scout's RI² score, AI RCA, and forecasting." } },
  },
  {
    title: 'Empowering MSPs to Deliver SLA-Driven Reliability Insights to Clients',
    image: '/Images/case-studies/meta-image-rpi-case-study-5.jpg',
    imageAlt: 'MSPs to Deliver SLA-Driven Reliability',
    href: '/sladrivenreliabilitycasestudy.html',
    date: 'Feb 23, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Improving IT Reliability Reporting for a Financial Institution',
    image: '/Images/case-studies/meta-image-rpi-case-study-6.jpg',
    imageAlt: 'Improving IT Reliability Reporting',
    href: '/itreliabilityreporting.html',
    date: 'Feb 26, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Achieving Predictive Maintenance in Manufacturing Using AI Observability',
    image: '/Images/case-studies/meta-image-rpi-case-study-7.jpg',
    imageAlt: 'Achieving Predictive Maintenance',
    href: '/predictivemaintenancecasestudy.html',
    date: 'Mar 2, 2026',
  },
  {
    title: 'Getting Cloud Migration Right with Scout: Turning Reliability into a Business Advantage',
    image: '/Images/case-studies/meta-image-rpi-case-study-8.jpg',
    imageAlt: 'Getting Cloud Migration Right',
    href: '/cloudmigrationcasestudy.html',
    date: 'Mar 16, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Strengthening Business Continuity with Reliability Intelligence Index (RI²)',
    image: '/Images/case-studies/meta-image-rpi-case-study-9.jpg',
    imageAlt: 'Strengthening Business Continuity with Reliability Intelligence Index (RI²)',
    href: '/strengtheningbusinesscasestudy.html',
    date: 'Mar 24, 2026',
    updated: '2026-09-23',
    differs: { ld: { headline: 'Business Continuity with Reliability Intelligence Index | Scout' } },
  },
  {
    title: 'From Chaos to Clarity: How a Telecom Giant Simplified IT Operations with AI',
    image: '/Images/case-studies/meta-image-rpi-case-study-10.jpg',
    imageAlt: 'From Chaos to Clarity',
    href: '/chaostoclaritycasestudy.html',
    date: 'Mar 30, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'How Event Intelligence System Cut Alert Noise by 97%',
    image: '/Images/case-studies/meta-image-eis-case-study-1.png',
    imageAlt: 'How Event Intelligence System Cut Alert Noise by 97%',
    href: '/eiscutalertcasestudy.html',
    date: 'May 14, 2026',
    updated: '2026-09-23',
    differs: { ld: { published: '2026-05-15' } },
  },
  {
    title: 'Event Intelligence System: Reduce MTTR for Global NOC',
    image: '/Images/case-studies/meta-image-eis-case-study-2.jpeg',
    imageAlt: 'Event Intelligence System: Reduce MTTR for Global NOC',
    href: '/eisreducemttr.html',
    date: 'May 18, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Event Intelligence System Unifies Hybrid Cloud for Major Bank',
    image: '/Images/case-studies/meta-image-eis-case-study-3.png',
    imageAlt: 'Event Intelligence System Unifies Hybrid Cloud for Major Bank',
    href: '/eishybridcloudcasestudy.html',
    date: 'May 21, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Event Intelligence Systems Fix Multi-Vendor Monitoring',
    image: '/Images/case-studies/meta-image-eis-case-study-4.png',
    imageAlt: 'Event Intelligence Systems Fix Multi-Vendor Monitoring',
    href: '/eismultivendorcasestudy.html',
    date: 'May 27, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Event Intelligence Systems Ensure Reliability for Retail',
    image: '/Images/case-studies/meta-image-eis-case-study-5.png',
    imageAlt: 'Event Intelligence Systems Ensure Reliability for Retail',
    href: '/eisreliabilityretailcasestudy.html',
    date: 'Jun 1, 2026',
    updated: '2026-09-23',
  },
  {
    title: 'Agentic AI Event Intelligence System for Telecom NOC',
    image: '/Images/case-studies/meta-image-eis-case-study-6.jpeg',
    imageAlt: 'Agentic AI Event Intelligence System for Telecom NOC',
    href: '/eistelecomnoccasestudy.html',
    date: 'Jun 3, 2026',
    updated: '2026-09-24',
    differs: { ld: { description: "Scout's Agentic AI Event Intelligence System helped a telecom NOC reduce alert noise, speed root cause detection, and improve service assurance." } },
  },
  {
    title: 'GenAI Event Intelligence Systems Transform Healthcare IT',
    image: '/Images/case-studies/meta-image-eis-case-study-7.png',
    imageAlt: 'GenAI Event Intelligence Systems Transform Healthcare IT',
    href: '/genaieishealthcarecasestudy.html',
    date: 'Jun 11, 2026',
    updated: '2026-09-24',
  },
  {
    title: 'Event Intelligence Systems Prevent Outages for FinTech',
    image: '/Images/case-studies/meta-image-eis-case-study-8.webp',
    imageAlt: 'Event Intelligence Systems Prevent Outages for FinTech',
    href: '/eisfintechcasestudy.html',
    date: 'Jun 17, 2026',
    updated: '2026-09-24',
  },
  {
    title: 'Event Intelligence Systems Drive ROI for Manufacturing',
    image: '/Images/case-studies/meta-image-eis-case-study-9.png',
    imageAlt: 'Event Intelligence Systems Drive ROI for Manufacturing',
    href: '/eisroicasestudy.html',
    date: 'Jun 24, 2026',
    updated: '2026-09-24',
  },
  {
    title: 'Event Intelligence Systems: From 50 Tools to One Platform',
    image: '/Images/case-studies/meta-image-eis-case-study-10.webp',
    imageAlt: 'Event Intelligence Systems: From 50 Tools to One Platform',
    href: '/eistoolstoplatformcasestudy.html',
    date: 'Jul 2, 2026',
    updated: '2026-09-24',
  },
  {
    title: 'Stopping agent drift with Promise Theory governance',
    image: '/Images/case-studies/meta-image-promise-theory-case-study-1.webp',
    imageAlt: 'Stopping agent drift with Promise Theory governance',
    href: '/agentdriftpromisetheorycasestudy.html',
    date: 'Jul 22, 2026',
    updated: '2026-09-24',
  },
  {
    title: 'Preventing deceptive agents with Promise Theory validation',
    image: '/Images/case-studies/meta-image-promise-theory-case-study-2.webp',
    imageAlt: 'AI-powered contract management dashboard with robotic hand, digital agreement, and compliance analytics',
    href: '/deceptiveagentspromisetheorycasestudy.html',
    date: 'Aug 4, 2026',
    updated: '2026-09-24',
  },
  {
    title: 'Coordinating Multi-Agents with Promise Theory',
    image: '/Images/case-studies/meta-image-promise-theory-case-study-3.webp',
    imageAlt: "Left: AI agents wired to a single overloaded orchestrator with error warnings. Right: Scout's Promise Engine verifying each agent handoff with a checkmark before work proceeds.",
    href: '/multiagentpromisethoerycasestudy.html',
    date: 'Aug 7, 2026',
    updated: '2026-09-24',
  },
  {
    title: 'Scaling Swarm Agents Using Promise Theory',
    image: '/Images/case-studies/meta-image-promise-theory-case-study-4.webp',
    imageAlt: 'Scaling Swarm Agents Using Promise Theory',
    href: '/swarmagentpromisetheorycasestudy.html',
    date: 'Aug 25, 2026',
    updated: '2026-09-24',
    differs: { ld: { description: 'See how a US pharma distributor scaled from 25 to over 1,000 swarm agents with Promise Theory, cutting coordination latency from 9.1s to 220ms.' } },
  },
  {
    title: 'ISO/IEC 42001 Compliance with Promise Theory',
    image: '/Images/case-studies/meta-image-promise-theory-case-study-5.webp',
    imageAlt: 'ISO/IEC 42001 Compliance with Promise Theory',
    href: '/iso42001promisetheorycasestudy.html',
    date: 'Sep 1, 2026',
    updated: '2026-09-24',
    differs: { breadcrumb: 'Passing ISO/IEC 42001 Audits with Promise Theory Governance' },
  },
  {
    title: 'From Alert Noise to Governed Escalation',
    image: '/Images/case-studies/meta-image-promise-theory-case-study-6.webp',
    imageAlt: 'From Alert Noise to Governed Escalation',
    href: '/governed-escalation-case-study.html',
    date: 'Sep 15, 2026',
    updated: '2026-09-24',
  },
  {
    title: 'Building Trust in AI Agents with Promise Theory Benefits',
    image: '/Images/case-studies/meta-image-promise-theory-case-study-7.webp',
    imageAlt: 'Building Trust in AI Agents with Promise Theory Benefits',
    href: '/building-trust-ai-agents-promise-theory-benefits.html',
    date: 'Sep 17, 2026',
    updated: '2026-09-24',
    differs: { breadcrumb: 'Building Trust in AI Agents - The Benefits of Promise Theory' },
  },
  {
    title: 'Standardizing Agent Accountability with Promise Theory',
    image: '/Images/case-studies/meta-image-promise-theory-case-study-8.webp',
    imageAlt: 'AI agent accountability with Promise Theory governance and traceable commitments.',
    href: '/standardizing-agent-accountability-promise-theory.html',
    date: 'Sep 24, 2026',
    updated: '2026-09-24',
  },
  {
    title: 'Governed AI for Payment Exceptions',
    image: '/Images/case-studies/meta-image-agent-studio-case-study-1.webp',
    imageAlt: 'Governed AI agents for financial services payment exception workflow',
    href: '/governed-ai-agents-financial-services.html',
    date: 'Oct 26, 2026',
    updated: '2026-09-24',
    differs: { ld: { published: '2026-09-24' } },
  },
  {
    title: 'Trusted AI Knowledge Agents for Healthcare',
    image: '/Images/case-studies/meta-image-agent-studio-case-study-2.webp',
    imageAlt: 'Scout Agentics case studies highlighting AI monitoring, observability, AI agent governance, and enterprise reliability',
    href: '/trusted-ai-knowledge-agents-healthcare.html',
    date: 'Oct 28, 2026',
    updated: '2026-09-24',
    differs: { ld: { published: '2026-09-24', image: 'https://www.scoutagentics.com/Images/case-studies/meta-image-agent-studio-case-study-1.webp' } },
  },
  {
    title: 'Multi-Agent AI for Insurance Claims Review',
    image: '/Images/case-studies/meta-image-agent-studio-case-study-3.webp',
    imageAlt: 'Multi-agent AI organizing evidence for insurance claims review with human oversight',
    href: '/multi-agent-ai-insurance-claims-review.html',
    date: 'Nov 6, 2026',
    updated: '2026-09-24',
    differs: { ld: { published: '2026-09-24', image: 'https://www.scoutagentics.com/Images/case-studies/meta-image-agent-studio-case-study-1.webp' } },
  },
  {
    title: 'AI for Legal Document Review: Keeping Lawyers in Control',
    image: '/Images/case-studies/meta-image-agent-studio-case-study-4.webp',
    imageAlt: 'AI for Legal Document Review: Keeping Lawyers in Control',
    href: '/auditable-ai-agents-legal-document-review.html',
    date: 'Nov 17, 2026',
    updated: '2026-11-16',
    differs: { ld: { published: '2026-11-16' } },
  },
  {
    title: 'AI Workflow Automation in Manufacturing',
    image: '/Images/case-studies/meta-image-agent-studio-case-study-5.webp',
    imageAlt: 'AI Workflow Automation in Manufacturing',
    href: '/ai-workflow-automation-manufacturing.html',
    date: 'Dec 1, 2026',
    updated: '2026-11-16',
    differs: { ld: { published: '2026-11-16' } },
  },
];

/** Pages that exist (the live site has them) but are not on /Case-Studies.html. */
export const UNLISTED: Unlisted[] = [
  {
    title: 'Boosting Application Reliability for a SaaS Company',
    href: '/Application%20Reliability-Case-study.html',
    listed: false,
  },
  {
    title: 'Centralizing IT Management for a Government Agency',
    href: '/Government%20Agency-Case-study.html',
    listed: false,
  },
  {
    title: 'Standardizing Hybrid Reliability with Scout and Broadcom DX OI',
    href: '/HybridReliabilityCaseStudy.html',
    listed: false,
  },
  {
    title: 'Enhancing Network Security for a Financial Institution',
    href: '/Network%20Security-Case-study.html',
    listed: false,
  },
  {
    title: 'Scaling IT Operations for a Growing Tech Startup',
    href: '/Tech%20Startup-Case-study.html',
    listed: false,
  },
];

const decode = (href: string) => { try { return decodeURIComponent(href).toLowerCase(); } catch { return href.toLowerCase(); } };

/** The case study at an address, listed or not. Throws for an address that is not here, so a new page cannot miss its entry. */
export function caseStudy(href: string): CaseStudy | Unlisted {
  const found = [...CASE_STUDIES, ...UNLISTED].find((study) => decode(study.href) === decode(href));
  if (!found) throw new Error(`No case study at ${href}: add it to data/case-studies.ts`);
  return found;
}
