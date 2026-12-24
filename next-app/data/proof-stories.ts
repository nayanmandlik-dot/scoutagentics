/** How the result is shown. */
type Ring =
  | { from: number; to?: number; unit: string; about?: true } // a share: `to` makes it a range
  | { from: number; noun: string } // one of something, e.g. 1 + "score": counts up, then the word
  | { text: string } // a figure that is shown as written
  | { check: true }; // no figure on the case study page: a tick

export type CaseStory = {
  title: string;
  text?: string;
  href?: string;
  image?: string;
  /** Shape of the picture (width / height in pixels) when it is not 3 / 2, so that it is shown whole. */
  ratio?: string;
  /** Part of the picture to keep when it is cropped, e.g. "right". */
  focus?: string;
  /** Short result and what it means. */
  result: string;
  label: string;
  ring: Ring;
  /** Small label above the title, and who said it. */
  tag?: string;
  by?: string;
  facts?: { label: string; text: string }[];
  numbers?: { value: string; label: string }[];
};

const less = (from: number, label: string, about?: true) => ({ result: `${about ? '~' : ''}${from}%`, label, ring: { from, unit: '%', about } });
const range = (from: number, to: number, label: string) => ({ result: `${from}–${to}%`, label, ring: { from, to, unit: '%' } });
const one = (noun: string, label: string) => ({ result: `1 ${noun}`, label, ring: { from: 1, noun } });
const tick = (result: string, label: string) => ({ result, label, ring: { check: true as const } });

/**
 * Every case study used in a "Proof that … works" section. Pages pick theirs by name.
 * Results come from the case study page each one links to. Where that page gives no figure, or says its figures still
 * need checking (ISO 42001, swarm agents), the story shows a tick or what the card already said.
 */
export const CASES = {
  fortune200: {
    href: '/Fortune200Reliability.html', image: '/Images/case-studies/cover-fortune-200-reliability.webp',
    title: 'Fortune 200 Reliability with Scout + Broadcom NetOps',
    text: 'Delivering executive-ready reliability at a Fortune 200 manufacturer with Scout and Broadcom NetOps — one command hub for the whole operation.',
    ...less(41, 'lower MTTR'),
  },
  logistics: {
    href: '/GlobalLogisticCaseStudy.html', image: '/Images/case-studies/cover-global-logistics.webp',
    title: 'Global Logistics Incident Response Automation',
    text: 'Scout and AppNeta gave a global logistics team real-time visibility, AI-driven monitoring, and faster MTTR to prevent delays and improve delivery reliability.',
    ...range(40, 60, 'lower MTTR'),
  },
  retailer: {
    href: '/MultiCloudVisibilityCaseStudy.html', image: '/Images/case-studies/cover-multi-cloud-retailer.webp',
    title: 'Multi-Cloud Visibility for a Global Retailer',
    text: 'A global retailer uses Scout to unify multi-cloud observability into a single reliability score with predictive insights, reducing noise and speeding incident resolution.',
    ...one('score', 'across clouds and tools'),
  },
  downtime: {
    href: '/SecuringHealthcareCaseStudy.html', image: '/Images/case-studies/Case-study-4-meta.jpg', ratio: '1200 / 630', focus: 'right',
    title: 'Reducing Downtime for a Manufacturing Company',
    text: 'Scout and Amazon Bedrock reduced alert fatigue, improved uptime, and strengthened compliance across a demanding operational environment.',
    ...less(47, 'fewer alerts reaching people'),
  },
  ecommerce: {
    href: '/Customer%20Experience-Case-study.html', image: '/Images/case-studies/Case-study-5-meta.jpg',
    title: 'Improving Customer Experience for an E-Commerce Platform',
    text: 'Scout boosted e-commerce customer experience with AI-driven monitoring, real-time alerts, and reliability insights for retail teams.',
    ...less(30, 'lower customer churn'),
  },
  multiAgents: {
    href: '/multiagentpromisethoerycasestudy.html', image: '/Images/case-studies/meta-image-promise-theory-case-study-3.webp', ratio: '2048 / 1076',
    title: 'Coordinating Multi-Agents with Promise Theory',
    text: 'Scout used Promise Theory to coordinate autonomous AI agents through verifiable promises and continuous trust verification.',
    ...less(78, 'of workflows run without human touch'),
  },
  agentDrift: {
    href: '/agentdriftpromisetheorycasestudy.html', image: '/Images/case-studies/meta-image-promise-theory-case-study-1.webp', ratio: '2500 / 1313',
    title: 'Stopping Agent Drift with Promise Theory Governance',
    text: 'Scout used Promise Theory governance to detect agent drift, prevent out-of-scope actions, and verify autonomous decisions before execution.',
    ...less(60, 'less manual oversight', true),
  },
  swarm: {
    href: '/swarmagentpromisetheorycasestudy.html', image: '/Images/case-studies/meta-image-promise-theory-case-study-4.webp', ratio: '1672 / 941',
    title: 'Scaling Swarm Agents Using Promise Theory',
    text: 'A US pharma distributor scaled from 25 to over 1,000 swarm agents with Promise Theory, cutting coordination latency from 9.1s to 220ms.',
    result: '1,000+', label: 'swarm agents, up from 25', ring: { text: '1,000+' },
  },
  iso42001: {
    href: '/iso42001promisetheorycasestudy.html', image: '/Images/case-studies/meta-image-promise-theory-case-study-5.webp',
    title: 'Passing ISO/IEC 42001 Audits with Promise Theory Governance',
    text: 'Scout uses Promise Theory to enforce AI controls, improve decision traceability, automate audit evidence, and support ISO/IEC 42001 compliance.',
    ...tick('Audit-ready', 'full lineage for every agent action'),
  },
  analytics: {
    href: '/ReliabilityAnalyticsCaseStudy.html', image: '/Images/case-studies/cover-predictive-analytics.webp',
    title: 'Reduce Downtime 45% with Predictive Analytics',
    text: 'Scout reduced downtime by 45% by unifying infrastructure, application, and network telemetry into a predictive reliability score.',
    ...less(45, 'less downtime'),
  },
  reporting: {
    href: '/itreliabilityreporting.html', image: '/Images/case-studies/cover-financial-reporting.webp',
    title: 'IT Reliability Reporting for Financial Firms',
    text: 'A large financial institution unified fragmented uptime reporting into a single, business-readable RI² score for IT and executives alike.',
    ...one('score', 'per service, clear to everyone'),
  },
  continuity: {
    href: '/strengtheningbusinesscasestudy.html', image: '/Images/case-studies/cover-business-continuity.webp',
    title: 'Business Continuity with Reliability Intelligence Index',
    text: "A large-scale enterprise leveraged Scout's RI² and predictive reliability forecasting for a smooth cloud migration while maintaining business continuity.",
    ...one('view', 'of apps, cloud, and networks'),
  },
  msp: {
    href: '/sladrivenreliabilitycasestudy.html', image: '/Images/case-studies/meta-image-rpi-case-study-5.jpg', ratio: '1200 / 630',
    title: 'SLA-Driven Reliability Insights for MSPs',
    text: "A growing MSP used Scout's RI² score and AI-driven insights to standardize reliability reporting across cloud, networks, and apps.",
    ...one('method', 'to score every client'),
  },
  maintenance: {
    href: '/predictivemaintenancecasestudy.html', image: '/Images/case-studies/meta-image-rpi-case-study-7.jpg', ratio: '1214 / 814',
    title: 'Predictive Maintenance with AI Observability',
    text: "A manufacturer used Scout's RI² Index and AI reliability analytics to predict failures, cut downtime, and align ops with business risk.",
    ...one('metric', 'the whole team trusts'),
  },
  telecom: {
    href: '/chaostoclaritycasestudy.html', image: '/Images/case-studies/meta-image-rpi-case-study-10.jpg',
    title: 'Telecom IT Simplification with AI Observability',
    text: 'See how a telecom provider unified tool sprawl into one Reliability Intelligence Index (RI² score), cut alert noise, and sped up RCA with Scout.',
    ...range(25, 45, 'faster MTTR'),
  },
  fintech: {
    href: '/eisfintechcasestudy.html', image: '/Images/case-studies/meta-image-eis-case-study-8.webp',
    title: 'Event Intelligence Systems Prevent Outages for FinTech',
    text: "Scout's Event Intelligence System helped a FinTech cut MTTR by 71%, avoid four major outages, and save $6.4M with AI event correlation.",
    ...less(71, 'lower MTTR'),
  },
  onePlatform: {
    href: '/eistoolstoplatformcasestudy.html', image: '/Images/case-studies/meta-image-eis-case-study-10.webp', ratio: '2048 / 1076',
    title: 'Event Intelligence Systems: From 50 Tools to One Platform',
    text: 'See how event intelligence systems unify 50+ monitoring tools into one platform for faster incident response and reduced alert noise.',
    ...one('platform', 'instead of 50+ tools'),
  },
  alertNoise: {
    href: '/eiscutalertcasestudy.html', image: '/Images/case-studies/meta-image-eis-case-study-1.png',
    title: 'How Event Intelligence System Cut Alert Noise by 97%',
    text: 'Discover how the Event Intelligence System reduced alert noise by 97% with smarter event correlation and faster issue detection.',
    ...less(97, 'less alert noise'),
  },
  atScale: {
    href: '/Network%20Reliability-Case-study.html', image: '/Images/case-studies/Case-study-1-meta.jpg', ratio: '1200 / 630',
    title: 'Intelligent Observability at Scale',
    text: 'A global MSP layered Scout across Broadcom NetOps and AppNeta to turn raw telemetry into contextual, AI-powered insight.',
    ...tick('Unified insight', 'across customers and tools'),
  },
  coty: {
    href: '/IT%20Operations-Case-study.html', image: '/Images/case-studies/Case-study-2-meta.jpg', ratio: '1200 / 630',
    title: 'Unifying AI & Observability at Coty',
    text: 'Coty combined Scout with Broadcom DX NetOps to cut alert noise and accelerate decisions across its global IT footprint.',
    ...less(9, 'faster time to triage'),
  },
  publicSafety: {
    href: '/Application%20Performance-Case-study.html', image: '/Images/case-studies/Case-study-3-meta.jpg', ratio: '1038 / 630',
    title: 'AI-Driven Public Safety',
    text: 'A national emergency communications provider used Scout and Amazon Bedrock to shift from reactive response to proactive, autonomous resolution while maintaining 99.999% uptime.',
    ...less(83, 'less manual triage'),
  },
  monitoringCosts: {
    href: '/unifiedobservabilityplatformcasestudy.html', image: '/Images/case-studies/metaimagecasestudy4RPI.jpg',
    title: 'Cut Monitoring Costs 30% with Scout Observability',
    text: "An enterprise cut monitoring spend by 30% and improved IT service reliability using Scout's RI² score, AI RCA, and forecasting.",
    ...less(30, 'lower monitoring costs'),
  },
  hybrid: {
    href: '/HybridReliabilityCaseStudy.html', image: '/Images/case-studies/Case-study-5-meta.jpg',
    title: 'Hybrid Reliability Monitoring Case Study',
    text: "Combining Broadcom DX Operational Intelligence with Scout's RI², the enterprise standardized service-level reliability across hybrid environments.",
    ...one('view', 'of network, WAN, and cloud'),
  },
  migration: {
    href: '/cloudmigrationcasestudy.html', image: '/Images/case-studies/meta-image-rpi-case-study-8.jpg',
    title: 'Cloud Migration Reliability with Scout',
    text: "A large-scale enterprise used Scout's RI² score plus predictive reliability forecasting to smooth out their cloud migration.",
    ...one('score', 'shared by all teams'),
  },
} satisfies Record<string, CaseStory>;

/** "Customer success stories" on the solution pages: quotes, so there is no picture or page of their own. */
export const CUSTOMER_STORIES: CaseStory[] = [
  {
    tag: 'CTO', by: 'Maria S. - CTO, Leading Financial Services Organization',
    title: '"The ROI was clear within weeks. Scout pays for itself by preventing just one major incident per quarter."',
    result: '99.997%', label: 'Uptime maintained', ring: { text: '99.997%' },
    facts: [
      { label: 'Challenge', text: 'Required 99.99% uptime SLA with complex AWS infrastructure and compliance requirements.' },
      { label: 'Solution', text: "Deployed Scout's AWS-qualified monitoring with automated incident response workflows." },
    ],
    numbers: [{ value: '$2.4M', label: 'Annual cost savings' }, { value: '100%', label: 'Compliance audit pass rate' }],
  },
  {
    tag: 'VP of Engineering', by: 'James C. - VP of Engineering, Enterprise Technology Provider',
    title: '"Scout\'s AI capabilities transformed how we monitor our infrastructure. We catch issues before they impact customers."',
    ...less(75, 'Reduction in MTTR'),
    facts: [
      { label: 'Challenge', text: 'Managing multi-cloud infrastructure across AWS, Azure, and GCP with limited visibility into performance bottlenecks.' },
      { label: 'Solution', text: "Implemented Scout's unified observability platform with AI-powered root cause analysis and predictive alerts." },
    ],
    numbers: [{ value: '$1.8M', label: 'Annual cost savings' }, { value: '50%', label: 'Fewer false alerts' }],
  },
  {
    tag: 'Head of DevOps', by: 'Sarah J. - Head of DevOps, Global Retail Brand',
    title: '"During Black Friday, Scout prevented three potential outages that would have cost us millions. It\'s our secret weapon."',
    result: '99.95%', label: 'Uptime during Black Friday', ring: { text: '99.95%' },
    facts: [
      { label: 'Challenge', text: 'Critical e-commerce platform experiencing frequent outages during peak shopping seasons, impacting revenue.' },
      { label: 'Solution', text: "Deployed Scout's real-time monitoring with automated scaling recommendations and proactive incident prevention." },
    ],
    numbers: [{ value: '$5.2M', label: 'Revenue protected' }, { value: '90%', label: 'Faster incident response' }],
  },
];

const landingNumbers = [{ value: '50%', label: 'Increase in Latency Time' }, { value: '45%', label: 'Increase in Operational Efficiency' }, { value: '35%', label: 'Increase in App Uptime' }];

/** "Success Stories" on the advert landing pages. The result repeats the figure in the title. */
export const LANDING_STORIES: CaseStory[] = [
  {
    tag: 'Enhanced Efficiency', image: '/Images/case-ad-demo.png', ratio: '578 / 277',
    title: 'How Financial Firm reduced its Latency time by 50% in 6 months with Scout’s application manager',
    ...less(50, 'lower latency'),
    facts: [
      { label: 'Solution', text: 'Scout applied Application Management tools for real-time monitoring of application performance.' },
      { label: 'Conclusion', text: 'The financial services firm now benefits from improved reliability, deep insights, and reduced latency.' },
    ],
    numbers: landingNumbers,
  },
  {
    tag: 'Reduced Costs', image: '/Images/case-ad-demo2.png', ratio: '578 / 276',
    title: 'A struggling SaaS company boosted app reliability by 40% in 5 months.',
    ...less(40, 'better app reliability'),
    facts: [
      { label: 'Solution', text: 'Scout applied Application Management tools for real-time monitoring of performance.' },
      { label: 'Conclusion', text: 'The company now benefits from enhanced reliability, insights, and lower latency.' },
    ],
    numbers: landingNumbers,
  },
  {
    tag: 'Seamless User Experience', image: '/Images/case-ad-demo3.png', ratio: '578 / 276',
    title: 'A Global E-Commerce Firm improved User Experience by 30% with Scout.',
    ...less(30, 'better user experience'),
    facts: [
      { label: 'Solution', text: 'Scout centralized its dashboard for managing IT operations.' },
      { label: 'Conclusion', text: 'The agency now operates efficiently with better oversight and compliance.' },
    ],
    numbers: landingNumbers,
  },
];
