import type { Metadata } from 'next';
// Advert landing page. Only its own words are here; the layout is components/lu/MonitoringAdPage.
import MonitoringAdPage, { type AdFeature } from '@/components/lu/MonitoringAdPage';
import { AlertScreen, AssistantScreen, CloudScreen, DashboardScreen, ScoreScreen } from '@/components/lu/MonitoringScenes';
import TrialBanner from '@/components/sections/TrialBanner';

export const metadata: Metadata = {
  title: 'AI Monitoring Tool and AI Observability Platform to avoid critical issues ahead of time',
  description: 'AI Monitoring Tool to ensure seamless performance and system efficiency. Detect anomalies, predict failures, and gain real-time insights.',
  keywords: 'ScouIT ,scoutitai,monitoring Intelligent ',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/ai-observability.html' },
  other: { title: 'AI Monitoring Tool and AI Observability Platform to avoid critical issues ahead of time' },
};

const FEATURES: AdFeature[] = [
  {
    id: 'automated-monitoring', link: 'Real-Time Monitoring', icon: 'pulse',
    title: 'Automated Monitoring',
    lead: 'Optimize ITOPs performance with real-time AI monitoring and Solutions.',
    items: [
      { title: 'Real-Time Monitoring', text: "Continuously monitor your infrastructure's health and performance with AI-powered real-time insights. Detect anomalies instantly, prevent downtime, and optimize systems with instant alerts." },
      { title: '24/7 Anomaly Detection', text: 'Leverage AI-driven anomaly detection to spot issues early before the impact. Detect deviations automatically, reduce false positives, and ensure system reliability.' },
      { title: 'Automatic Root-Cause Analysis', text: 'Quickly identify the root cause of issues with AI-driven automated analysis. Reduce troubleshooting time and resolve problems faster with intelligent insights.' },
      { title: 'Reduced Operational Costs', text: 'Helps reduce operational costs by streamlining processes, improving efficiency, minimizing downtime, and enabling proactive decision-making.' },
    ],
    screen: <ScoreScreen />,
  },
  {
    id: 'intelligent-alerts', link: 'Automated Solutions', icon: 'bolt',
    title: 'Automated Solutions',
    lead: 'Enhance efficiency by reducing manual effort and minimizing downtime.',
    items: [
      { title: 'Automate Remediation', text: 'AI Assistant delivers quick solutions for issue resolution, reducing manual effort and downtime. Enhance efficiency and ensure system stability with intelligent, predictive capabilities.' },
      { title: 'Predictive Analysis', text: 'AI-driven predictive analysis uses historical data to identify trends, forecast outcomes, and enhance decision-making while tracking past incidents to improve monitoring strategies.' },
      { title: 'Rapid Troubleshooting', text: 'Quickly pinpoint root causes, reduce downtime, and accelerate resolution with automated recommendations.' },
      { title: 'Self-Learning AI Engine', text: 'Continuously refines suggestions based on past incidents.' },
    ],
    screen: <CloudScreen />,
    banner: <TrialBanner title="Take Your First Step" lead={<>Try <b>30 Days</b> Free – AI-Powered IT Monitoring Platform!</>} />,
  },
  {
    id: 'ai-Powered', link: 'Smart Alerts', icon: 'alert',
    title: 'Intelligent Alerts',
    lead: 'Get tailored smart alerts that prioritize critical issues and reduce noise.',
    items: [
      { title: 'Automated Intelligent Alerts', text: 'Alerts when application performance thresholds are crossed, helping to prevent user impact and ensure consistent reliability.' },
      { title: 'Customizable Alert Rules', text: 'Stay ahead of issues tailored to your infrastructure. Reduce alert fatigue with intelligent notifications that prioritize critical events.' },
      { title: 'Noise Reduction & Prioritization', text: 'AI intelligently filters false alarms, minimizing alert fatigue while ensuring critical issues get immediate attention.' },
      { title: 'Multi-Channel Notifications', text: 'Receive alerts via email, SMS, Slack, or dashboards.' },
    ],
    screen: <AlertScreen />,
  },
  {
    id: 'AIDrivenInsights', link: 'AI-Driven Insights', icon: 'bulb',
    title: 'AI-Driven Insights',
    lead: 'Empower your enterprise with proactive decision-making and operational efficiency',
    items: [
      { title: 'AI-Driven Insights', text: 'Unlock deep visibility into your infrastructure with AI-powered analytics. Gain actionable insights, detect trends, and optimize performance with intelligent data-driven recommendations that enhance system reliability and efficiency.' },
      { title: 'NLP AI-Assistant', text: 'Need expert advice while monitoring? Scout’s AI-powered built-in chatbot provides instant assistance. Simply ask a question and get quick answers through dialogue I/O.' },
      { title: 'Data-Driven Decision Making', text: 'Enables analysis of historical performance data (logs & metrics) for understanding trends, challenges, & making reliable decisions.' },
      { title: 'Optimized IT Performance', text: 'Scout ensures your systems operate at peak efficiency with AI-driven monitoring. It detects, analyzes, and resolves issues to minimize downtime and maximize reliability.' },
    ],
    screen: <AssistantScreen />,
  },
  {
    id: 'Dashboards', link: 'Dashboards & Reports', icon: 'gauge',
    title: 'Dashboards & Analytics',
    lead: 'Gain real-time and historical insights for informed decision-making.',
    items: [
      { title: 'Unified View', text: 'Get a single-pane view of business insights to assess network and application health effortlessly without technical complexity.' },
      { title: 'Interactive Charts', text: 'Understand complex data easily with visually intuitive, interactive charts tailored to your needs.' },
      { title: 'Customizable Widgets', text: 'Personalize dashboards with drag-and-drop widgets to highlight key metrics.' },
      { title: 'Multi-Device Support', text: 'Stay informed with real-time alerts across multiple devices, ensuring quick issue resolution.' },
    ],
    screen: <DashboardScreen />,
    banner: <TrialBanner title={<>Step Into <span>AI-Powered</span> IT Monitoring</>} lead={<>Fully Functional for AI Monitoring Tool <b>30-Days.</b></>} />,
  },
];

export default function Page() {
  return (
    <MonitoringAdPage
      id="pg-ai-observability"
      hero={{
        badge: 'USA\'s Provider-Trusted #1 AI Observability Platform',
        title: 'AI-Powered IT Monitoring',
        accent: 'Easy Setup, Intelligent Insights',
        intro: 'Empowering IT teams with automated monitoring for maximum efficiency.',
        points: ['Auto-discover your entire network', 'Automated Alerts & Root Cause Analysis', 'AI-Driven Actionable Insights for IT Leaders'],
      }}
      heading={<>Simplified Enterprise Monitoring, <span>with AI-Powered Precision!</span></>}
      lead="Without AI, businesses face costly IT disruptions. Scout delivers real-time insights, predictive analytics, and automated responses for smooth operations."
      features={FEATURES}
      index="Reliability Intelligence Index (RI²)"
      trialForm="4a369ee4-feb5-4a60-aafb-17207cb5afe2"
      newsletterForm="6ad2d56d-3897-4619-965b-fa289219e09c"
    />
  );
}
