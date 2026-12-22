// Home page content. Copy, links and images are the live site's.
import type { IconName } from '../components/ds/Icon';

export const trust = [
  { image: '/Images/nav-icons/aws-qualify.svg', title: 'AWS Qualified Software', text: 'Verified Partner' },
  { image: '/Images/nav-icons/hippacompliant.svg', title: 'HIPAA Compliant', text: 'Healthcare Ready', href: 'http://trust.anisolutions.com' },
  { image: '/Images/nav-icons/soc2type2.svg', title: 'SOC 2 Type II', text: 'Certified', href: 'http://trust.anisolutions.com' },
  { image: '/Images/nav-icons/trustpilotnew.svg', title: 'Trustpilot', text: '4.6 / 5' },
];

/** Clockwise from the top, as in the original org chart image. */
export const agents = [
  { id: 'hadley', name: 'Hadley', role: 'Sales Manager' },
  { id: 'dana', name: 'Dana', role: 'Marketing Manager' },
  { id: 'sitterson', name: 'Sitterson', role: 'Finance Manager' },
  { id: 'curt', name: 'Curt', role: 'Product Manager' },
  { id: 'holden', name: 'Holden', role: 'IT Operations Manager' },
  { id: 'phoebe', name: 'Phoebe', role: 'EHR Manager' },
  { id: 'wendy', name: 'Wendy', role: 'Business Intelligence' },
  { id: 'ronald', name: 'Ronald', role: 'PMO Manager' },
  { id: 'truman', name: 'Truman', role: 'Special Projects Manager' },
  { id: 'jules', name: 'Jules', role: 'HR Manager' },
  { id: 'harbinger', name: 'The Harbinger', role: 'Compliance Manager' },
  { id: 'marty', name: 'Marty', role: 'IT Development Manager' },
];

export const capabilities = [
  'Explainable AI', 'Human-in-the-loop controls',
  'Policy enforcement', 'Agent traceability',
  'Enterprise-grade security', 'Swarm intelligence',
  'Built on Promise Theory',
];

export const risks: { label: string; icon: IconName }[] = [
  { label: 'Shadow AI and agent sprawl', icon: 'copy' },
  { label: 'Inconsistent decision making', icon: 'shuffle' },
  { label: 'Hallucinations and misinformation', icon: 'alert' },
  { label: 'Compliance and security risks', icon: 'unlock' },
  { label: 'Limited visibility into AI behavior', icon: 'eyeOff' },
];

export const caseStudies = [
  { title: 'Fortune 200 Reliability with Scout + Broadcom NetOps', text: 'Delivering executive-ready reliability at a Fortune 200 manufacturer with Scout and Broadcom NetOps.', image: '/Images/case-studies/Case-study-8-meta.jpg', href: '/Fortune200Reliability.html' },
  { title: 'Reducing Downtime for a Manufacturing Company', text: 'Scout and Amazon Bedrock reduced alert fatigue, improved uptime, and strengthened compliance across a demanding operational environment.', image: '/Images/case-studies/Case-study-4-meta.jpg', href: '/SecuringHealthcareCaseStudy.html' },
  { title: 'Improving Customer Experience for an E-Commerce Platform', text: 'Scout boosted e-commerce customer experience with AI-driven monitoring, real-time alerts, and reliability insights for retail teams.', image: '/Images/case-studies/Case-study-5-meta.jpg', href: '/Customer%20Experience-Case-study.html' },
];

export const posts = [
  { title: 'Complete Guide to AI-Powered Network Monitoring', category: 'Network Observability', date: 'Sep 12, 2025', image: '/Images/blog-feature/blog1.jpg', href: '/blog/complete-guide-to-ai-powered-network-monitoring/' },
  { title: 'Network Observability vs Traditional Monitoring: 2025 Comparison', category: 'Network Observability', href: '/blog/network-observability-vs-traditional-monitoring-2025-comparison/' },
  { title: '10 Signs Your Network Monitoring Needs an Upgrade', category: 'Network Observability', href: '/blog/10-signs-your-network-monitoring-needs-an-upgrade/' },
];

export const faqs = [
  { question: "What is Scout?", answer: "Scout is a governed agentic platform that helps organizations monitor IT environments, manage AI agents, improve operational reliability, and accelerate their transition to an agentic enterprise." },
  { question: "What are AI agents in Scout?", answer: "Scout uses specialized AI agents to analyze data, identify issues, provide insights, and support automated workflows across different areas of IT and business operations." },
  { question: "How does Scout help organizations adopt AI agents?", answer: "Scout helps organizations assess their readiness, identify high-value AI opportunities, build and deploy AI agents, and manage them across the enterprise." },
  { question: "What is the Reliability Intelligence Index (RI²)?", answer: "RI² is Scout's reliability metric that combines infrastructure and operational data into a unified score, helping teams understand system reliability and identify potential issues." },
  { question: "What is Mission Control in Scout?", answer: "Mission Control provides a centralized environment for using and monitoring AI agents across teams, departments, and business functions." },
  { question: "How does Scout support AI governance?", answer: "Scout provides governance capabilities, AI controls, oversight, and accountability mechanisms to help organizations operate AI agents in a controlled and responsible way." },
  { question: "Can Scout integrate with existing IT monitoring tools?", answer: "Yes. Scout can work with existing monitoring and observability tools, allowing organizations to use their current infrastructure while adding AI-powered intelligence and automation." },
  { question: "What is the Agentic Transformation Platform?", answer: "Scout's Agentic Transformation Platform provides ready-made AI agents and pre-built enterprise workflows for common IT operations. Users can select a pre-made agent or workflow, provide the required input or evidence, and run the analysis to review the results." },
  { question: "How can I get started with Scout?", answer: "You can book a demo with Scout. Our team will reach out, provide a walkthrough, and guide you through the purchase and setup process." },
  { question: "Is Scout compliant with industry security and data standards?", answer: "Yes. Scout is SOC 2 Type II certified, HIPAA compliant for healthcare-ready deployments, and recognized as an AWS Qualified Software Partner, reflecting its commitment to enterprise-grade security and compliance." }
];
