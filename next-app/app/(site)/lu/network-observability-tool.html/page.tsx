import type { Metadata } from 'next';
// Advert landing page. Only its own words are here; the layout is components/lu/MonitoringAdPage.
import MonitoringAdPage, { type AdFeature } from '@/components/lu/MonitoringAdPage';
import { AlertScreen, AssistantScreen, CloudScreen, DashboardScreen, OnboardScreen, ScoreScreen } from '@/components/lu/MonitoringScenes';
import TrialBanner from '@/components/sections/TrialBanner';

export const metadata: Metadata = {
  title: 'AI-Driven Network Observability Tool',
  description: 'Scout offers automated, real-time continuous observability, analysis, and optimization of networks. Gain AI-driven insights for fast and efficient network issue resolution.',
  keywords: 'ScouIT ,scoutitai,monitoring Intelligent ',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/network-observability-tool.html' },
  other: { title: 'AI-Driven Network Monitoring Software' },
};

const FEATURES: AdFeature[] = [
  {
    id: 'automated-monitoring', link: 'Quick Onboarding', icon: 'bolt',
    title: 'Quick Onboarding',
    lead: 'Effortlessly configure and launch network observability with minimal manual effort.',
    items: [
      { title: 'Easy Setup & Deployment', text: 'Enables quick installation with minimal configuration, allowing seamless network observability without complex setup.' },
      { title: 'Auto-Discovery & Instant Setup', text: 'Automatically detects all network devices, connections, and traffic patterns. Eliminates manual configurations with zero-touch deployment.' },
      { title: 'Pre-Built Monitoring Templates', text: 'Provides ready-made configurations to accelerate network observability setup reducing manual efforts.' },
      { title: 'Intuitive User Interface', text: 'Simple, guided workflows make it easy for teams to start network observability quickly.' },
    ],
    screen: <OnboardScreen />,
  },
  {
    id: 'intelligent-alerts', link: 'Visualize Network', icon: 'nodes',
    title: 'Visualize Network',
    lead: 'Get real-time, end-to-end visibility with automated topology mapping and interactive monitoring.',
    items: [
      { title: 'Automated Network Mapping', text: 'Instantly detect and map all devices with real-time network observability.' },
      { title: 'Network Traffic Flow Analysis', text: 'Track data movement between devices, analyze traffic patterns, and optimize bandwidth for seamless performance.' },
      { title: 'Distributed Network observability', text: 'Get real-time visibility across all locations and devices. AI-powered insights network ensure optimal performance and fast issue resolution.' },
      { title: 'Customizable Network Views', text: 'Filter devices, highlight critical assets, and tailor dashboards for a focused and efficient network observability experience.' },
    ],
    screen: <CloudScreen />,
    banner: <TrialBanner title="Take Your First Step" lead={<>Experience <b>30 days</b> of <b>Fully Functional</b>, Free IT Monitoring</>} />,
  },
  {
    id: 'ai-Powered', link: 'Real-Time Monitoring', icon: 'pulse',
    title: 'Automated Monitoring',
    lead: 'Optimize ITOPs performance with real-time AI-Powered Network observability and Solutions.',
    items: [
      { title: 'RealTime Network Observability', text: "Continuously monitor your network's health and performance with AI-powered real-time insights. Detect anomalies instantly, prevent downtime, and optimize systems with instant alerts." },
      { title: '24/7 Anomaly Detection', text: 'Automatically identify unusual network behavior and trigger alerts before issues escalate. Detect deviations automatically, reduce false positives, and ensure system reliability.' },
      { title: 'Automatic Root-Cause Analysis', text: 'Quickly identify the root cause of issues with AI-driven automated analysis. Reduce troubleshooting time and resolve problems faster with intelligent insights.' },
      { title: 'Reduced Operational Costs', text: 'Helps reduce operational costs by streamlining processes, improving efficiency, minimizing downtime, and enabling proactive decision-making.' },
    ],
    screen: <ScoreScreen score="RPI Score" />,
  },
  {
    id: 'AIDrivenInsights', link: 'Alerts & Notifications', icon: 'alert',
    title: 'Intelligent Alerts',
    lead: 'Ensure timely responses with smart, customizable alerts that prioritize critical network events.',
    items: [
      { title: 'Customizable Alert Rules', text: 'Define flexible thresholds, filters, and conditions to trigger alerts based on your network’s unique requirements.' },
      { title: 'Automated Intelligent Alerts', text: 'Alerts when application performance thresholds are crossed, helping to prevent user impact and ensure consistent reliability.' },
      { title: 'Noise Reduction & Prioritization', text: 'AI intelligently filters false alarms, minimizing alert fatigue while ensuring critical issues get immediate attention.' },
      { title: 'Multi-Channel Notifications', text: 'Receive alerts via email, SMS, Slack, or dashboards.' },
    ],
    screen: <AlertScreen />,
    banner: <TrialBanner title="Effortless & Risk-Free" lead={<>Your IT Infrastructure, Monitored Free for <b>30 days</b> Try Now!</>} />,
  },
  {
    id: 'Dashboards1', link: 'AI-Driven Insights', icon: 'bulb',
    title: 'AI-Driven Insights',
    lead: 'Empower your enterprise with proactive decision-making and operational efficiency.',
    items: [
      { title: 'AI-Driven Insights', text: 'Unlock deep visibility into your infrastructure with AI-powered analytics. Gain actionable insights, detect trends, and optimize performance with intelligent data-driven recommendations that enhance system reliability and efficiency.' },
      { title: 'AI Chatbot Assistance', text: 'Need expert advice while monitoring? Scout’s AI-powered built-in chatbot provides instant assistance. Simply ask a question and get quick answers through dialogue I/O.' },
      { title: 'Data-Driven Decision Making', text: 'Enables analysis of historical performance data (logs & metrics) for understanding trends, challenges, & making reliable decisions.' },
      { title: 'Boost Network Performance', text: 'Scout ensures your network operates at peak efficiency with AI-driven observability. It detects, analyzes, and resolves network issues in real time to minimize downtime and enhance reliability.' },
    ],
    screen: <AssistantScreen />,
  },
  {
    id: 'Dashboards', link: 'Dashboards & Reports', icon: 'gauge',
    title: 'Dashboards & Analytics',
    lead: 'Gain real-time and historical insights for informed decision-making.',
    items: [
      { title: 'Unified View', text: 'Get a single-pane view of business insights to assess network and application health effortlessly without technical complexity.' },
      { title: 'Personalized Dashboards', text: 'Customize layouts, widgets (drag & drop), and metrics to focus on the most critical network data.' },
      { title: 'Real-Time Data Visualization', text: 'Monitor live network performance with interactive graphs, charts, and heatmaps. Easily interpret complex data with interactive, intuitive charts.' },
      { title: 'Multi-Device Support', text: 'Stay informed with real-time alerts across multiple devices, ensuring quick issue resolution.' },
    ],
    screen: <DashboardScreen />,
    banner: <TrialBanner title={<>Step Into <span>AI-Powered</span> IT Monitoring</>} lead={<>Fully functional for <b>30-Days.</b></>} />,
  },
];

export default function Page() {
  return (
    <MonitoringAdPage
      id="pg-network-observability-tool"
      hero={{
        badge: 'USA\'s Provider-Trusted #1 Network Observability Tool',
        title: 'AI-Powered Network Observability',
        accent: 'Easy Setup, Intelligent Insights',
        intro: '24/7 visibility into your health and performance of your Network Infra.',
        points: ['Auto-discover your entire network', 'Automated Alerts & Root Cause Analysis', 'Prevent Downtime, Cut Costs.'],
      }}
      heading={<>Full-stack monitoring <span>with a single real-time observability platform</span></>}
      lead={'Identify Issues • Visualize Traffic • Automate Responses • Resolve Faster • Scale Confidently'}
      features={FEATURES}
      trialForm="9ccc7ee8-f1e0-4b15-9a20-be01a7c469ea"
      newsletterForm="53a1ae5d-3618-4e56-a0b1-699601b33a42"
    />
  );
}
