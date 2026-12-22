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

export const capabilities: { label: string; icon: IconName }[] = [
  { label: 'Explainable AI', icon: 'bulb' },
  { label: 'Human-in-the-loop controls', icon: 'user' },
  { label: 'Policy enforcement', icon: 'clipboard' },
  { label: 'Agent traceability', icon: 'route' },
  { label: 'Enterprise-grade security', icon: 'shield' },
  { label: 'Swarm intelligence', icon: 'nodes' },
  { label: 'Built on Promise Theory', icon: 'handshake' },
];

export const risks: { label: string; icon: IconName }[] = [
  { label: 'Shadow AI and agent sprawl', icon: 'copy' },
  { label: 'Inconsistent decision making', icon: 'shuffle' },
  { label: 'Hallucinations and misinformation', icon: 'alert' },
  { label: 'Compliance and security risks', icon: 'unlock' },
  { label: 'Limited visibility into AI behavior', icon: 'eyeOff' },
];

/** Same figures as the Solutions menu. */
export const stats = [
  { value: 500, decimals: 0, suffix: '', label: 'Companies Worldwide' },
  { value: 40, decimals: 0, suffix: '%', label: 'Avg. Downtime Reduction' },
  { value: 99.9, decimals: 1, suffix: '%', label: 'Uptime SLA Achieved' },
];

export const caseStudies = [
  { title: 'Fortune 200 Reliability with Scout + Broadcom NetOps', text: 'Delivering executive-ready reliability at a Fortune 200 manufacturer with Scout and Broadcom NetOps.', image: '/Images/case-studies/Case-study-8-meta.jpg', href: '/Fortune200Reliability.html' },
  { title: 'Reducing Downtime for a Manufacturing Company', text: 'Scout and Amazon Bedrock reduced alert fatigue, improved uptime, and strengthened compliance across a demanding operational environment.', image: '/Images/case-studies/Case-study-4-meta.jpg', href: '/SecuringHealthcareCaseStudy.html' },
  { title: 'Improving Customer Experience for an E-Commerce Platform', text: 'Scout boosted e-commerce customer experience with AI-driven monitoring, real-time alerts, and reliability insights for retail teams.', image: '/Images/case-studies/Case-study-5-meta.jpg', href: '/Customer%20Experience-Case-study.html' },
];

/** Client quotes already published on the solution pages. */
export const testimonials = [
  { quote: 'Thanks to Scout, we have gained insights and visibility into our network that other free tools simply couldn’t offer. We can now catch network issues in real-time that we used to overlook, allowing us to take proactive steps and keep our network running smoothly.', name: 'John Preston', role: 'CIO', photo: '/Images/Ad-marketing/John-testo.png' },
  { quote: 'The return on investment is the Scout’s precise root cause analysis. It eliminates the blind spots by showing the exact source of the problem.', name: 'Mark Miller', role: 'IT-OPs Manager', photo: '/Images/Ad-marketing/testo6.svg' },
  { quote: 'Before Scout, we spent a lot of time looking through metrics, logs, and traces to understand user experience. Now, it only takes us minutes or even seconds. This has lowered our operational costs.', name: 'Ramesh Viswanathan', role: 'Senior Solution Architect', photo: '/Images/Ad-marketing/new-test-ai.png' },
  { quote: 'The AI and Automation tools were a big differentiator. Our team was fascinated by the software’s ability to transform insights into action and streamline operations.', name: 'Luca Brown', role: 'Principal Architect', photo: '/Images/Ad-marketing/testo4.svg' },
  { quote: 'With Scout’s automation and alerting capabilities, we have found it considerably easier to manage network problems by being alerted to warnings and errors in a timely manner. This helped us in maintaining a stable system.', name: 'Alex Muller', role: 'Senior Vice-president', photo: '/Images/Ad-marketing/testo2.svg' },
  { quote: 'We’ve found this monitoring system to be the finest we’ve ever employed. It’s incredibly intuitive, easy to use and offers a complete perspective on network devices and traffic flow.', name: 'Christian Tomlinson', role: 'Director of DevOps', photo: '/Images/Ad-marketing/Christian-testo.png' },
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
