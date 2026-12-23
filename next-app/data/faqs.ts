/** Pictures that can go with a question; see components/sections/FaqSection.tsx. */
export type SceneName = 'unified' | 'intelligence' | 'getStarted' | 'integrations' | 'savings' | 'security' | 'reporting' | 'adopt' | 'mission' | 'governance' | 'readyMade' | 'performance' | 'dependency';
export type Faq = { question: string; answer: string; scene?: SceneName };

/** Default questions for the shared FAQ section. */
export const FAQS: Faq[] = [
  {
    question: 'What makes Scout different from other monitoring platforms?',
    answer: "Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Path Index (RPI) in a single dashboard. Our AI doesn't just alert you—it predicts issues before they happen and recommends fixes.",
  },
  {
    question: "How does Scout's intelligence work?",
    answer: "Scout uses advanced machine learning algorithms to analyze patterns in your infrastructure data. It learns from historical incidents, identifies anomalies, and predicts potential issues before they impact your services. The AI continuously improves its accuracy by learning from your environment's unique characteristics.",
  },
  {
    question: 'How do I get started with Scout?',
    answer: "Getting started is simple. Schedule a free RPI assessment with our team, and we'll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools.",
  },
  {
    question: 'Do I need to replace my existing monitoring tools?',
    answer: 'No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.',
  },
  {
    question: 'How much can I actually save with Scout?',
    answer: 'Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.',
  },
  {
    question: 'Is my data secure?',
    answer: "Absolutely. Security is our top priority. Scout uses enterprise-grade encryption for data in transit and at rest. We're SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information.",
  },
  {
    question: 'Can I use Scout for compliance and SLA reporting?',
    answer: 'Yes, Scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Path Index (RPI) gives you a single metric to track service reliability across all your infrastructure.',
  },
];

/** Questions on the network and application monitoring pages. */
export const MONITORING_FAQS: Faq[] = [
  {
    scene: 'unified',
    question: 'What does the red and green status on my dashboard indicate?',
    answer: 'The red color indicates that the respective application or location is not active, while the green color indicates that it is active.',
  },
  {
    scene: 'getStarted',
    question: 'How long will it take me to start monitoring with Scout?',
    answer: 'After implementation, you can easily add the application you want to monitor and in about five minutes you would be able to monitor the performance of the application.',
  },
  {
    scene: 'performance',
    question: 'What do the numbers mean on the status dashboard?',
    answer: 'The numbers on the left side indicate the data loss percentage, and the right side indicates the latency. These are used as the major KPIs of performance indicators.',
  },
  {
    scene: 'reporting',
    question: 'What is the ‘Reliability Score’ on the dashboard?',
    answer: 'Scout uses proprietary scoring formulas based on industries we have worked with. The reliability for any given service is calculated in real-time to show how resilient that service is to experience.',
  },
  {
    scene: 'mission',
    question: 'Can I put the Scout dashboards up in all of our support centers without paying extra?',
    answer: 'Yes, according to your ‘number of users’ agreement with A&I.',
  },
  {
    scene: 'integrations',
    question: 'Can I add my own monitoring data from our tools to the Scout dashboards?',
    answer: 'Scout’s enterprise pack has upgrades that allow users to integrate their own monitoring data and even include it to calculate the reliability score.',
  },
  {
    scene: 'intelligence',
    question: 'Is Scout just synthetically monitoring websites?',
    answer: 'Unlike traditional synthetic monitors, Scout uses both active and passive network monitoring to create synthetic traffic for any given service path. Therefore, Scout can marry network performance with application performance in real-time.',
  },
  {
    scene: 'governance',
    question: 'How are the alerts configured?',
    answer: 'You can configure alerts by creating an Alert Global Policy. Alerts can be set on monitoring types like Data Loss, Data Jitter, and Latency. Set caution and danger thresholds for these types, and triggered alerts can be seen on the Manage Alert screen when thresholds are met.',
  },
  {
    scene: 'security',
    question: 'Can Scout monitor through a VPN?',
    answer: 'Yes, since Scout utilizes synthetic monitoring, it can follow a network just like your users do.',
  },
  {
    scene: 'dependency',
    question: 'How can Scout see into and monitor networks outside of my control?',
    answer: 'Scout uses a synthetic or active monitoring approach rather than a legacy SNMP approach, allowing it to provide performance visibility into any network or web application that your users can reach.',
  },
];
