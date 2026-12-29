import type { Metadata } from 'next';
// Advert landing page. Only its own words are here; the layout is components/lu/MonitoringAdPage.
import MonitoringAdPage, { type AdFeature } from '@/components/lu/MonitoringAdPage';
import { AlertScreen, AssistantScreen, CloudScreen, DashboardScreen, OnboardScreen, ScoreScreen } from '@/components/lu/MonitoringScenes';
import TrialBanner from '@/components/sections/TrialBanner';

export const metadata: Metadata = {
  title: 'AI-Driven Network Monitoring Software',
  description: 'Scout - Automated and Real Time Continuous monitoring ,Analysis, and Optimisation of Network. AI Driven Insights for Quick Network Issue Resolution.',
  keywords: 'ScouIT ,scoutitai,monitoring Intelligent ',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/network-monitoring.html' },
  other: { title: 'AI-Driven Network Monitoring Software' },
};

const FEATURES: AdFeature[] = [
  {
    id: 'automated-monitoring', link: 'Quick Onboarding', icon: 'bolt',
    title: 'Quick Onboarding',
    lead: 'Effortlessly configure and launch network monitoring with minimal manual effort.',
    items: [
      { title: 'Easy Setup & Deployment', text: 'Enables quick installation with minimal configuration, allowing seamless network monitoring without complex setup.' },
      { title: 'Auto-Discovery & Instant Setup', text: 'Automatically detects all network devices, connections, and traffic patterns. Eliminates manual configurations with zero-touch deployment.' },
      { title: 'Pre-Built Monitoring Templates', text: 'Provides ready-made configurations to accelerate network monitoring setup reducing manual efforts.' },
      { title: 'Intuitive User Interface', text: 'Simple, guided workflows make it easy for teams to start network monitoring quickly.' },
    ],
    screen: <OnboardScreen />,
  },
  {
    id: 'intelligent-alerts', link: 'Visualize Network', icon: 'nodes',
    title: 'Visualize Network',
    lead: 'Get real-time, end-to-end visibility with automated topology mapping and interactive monitoring.',
    items: [
      { title: 'Automated Network Mapping', text: 'Instantly detect and map all devices with real-time network monitoring.' },
      { title: 'Network Traffic Flow Analysis', text: 'Track data movement between devices, analyze traffic patterns, and optimize bandwidth for seamless performance.' },
      { title: 'Distributed Network Monitoring', text: 'Get real-time visibility across all locations and devices. AI-powered insights network ensure optimal performance and fast issue resolution.' },
      { title: 'Customizable Network Views', text: 'Filter devices, highlight critical assets, and tailor dashboards for a focused and efficient network monitoring experience.' },
    ],
    screen: <CloudScreen />,
    banner: <TrialBanner title="Take Your First Step" lead={<>Experience <b>30 days</b> of <b>Fully Functional</b>, Free IT Monitoring</>} demo="Book a Scout Demo" />,
  },
  {
    id: 'ai-Powered', link: 'Real-Time Monitoring', icon: 'pulse',
    title: 'Automated Monitoring',
    lead: 'Optimize ITOPs performance with real-time AI-Powered Network monitoring and Solutions.',
    items: [
      { title: 'RealTime Network Monitoring', text: "Continuously monitor your network's health and performance with AI-powered real-time insights. Detect anomalies instantly, prevent downtime, and optimize systems with instant alerts." },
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
    banner: <TrialBanner title="Effortless & Risk-Free" lead={<>Your IT Infrastructure, Monitored Free for <b>30 days</b> Try Now!</>} demo="Book a Scout Demo" />,
  },
  {
    id: 'Dashboards1', link: 'AI-Driven Insights', icon: 'bulb',
    title: 'AI-Driven Insights',
    lead: 'Empower your enterprise with proactive decision-making and operational efficiency.',
    items: [
      { title: 'AI-Driven Insights', text: 'Unlock deep visibility into your infrastructure with AI-powered analytics. Gain actionable insights, detect trends, and optimize performance with intelligent data-driven recommendations that enhance system reliability and efficiency.' },
      { title: 'AI Chatbot Assistance', text: 'Need expert advice while monitoring? Scout’s AI-powered built-in chatbot provides instant assistance. Simply ask a question and get quick answers through dialogue I/O.' },
      { title: 'Data-Driven Decision Making', text: 'Enables analysis of historical performance data (logs & metrics) for understanding trends, challenges, & making reliable decisions.' },
      { title: 'Boost Network Performance', text: 'Scout ensures your network operates at peak efficiency with AI-driven monitoring. It detects, analyzes, and resolves network issues in real time to minimize downtime and enhance reliability.' },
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
    banner: <TrialBanner title={<>Step Into <span>AI-Powered</span> IT Monitoring</>} lead={<>Fully Functional for AI Monitoring Tool <b>30-Days.</b></>} />,
  },
];

export default function Page() {
  return (
    <MonitoringAdPage
      id="pg-network-monitoring"
      hero={{
        badge: 'USA\'s Provider-Trusted #1 Network Monitoring Software',
        title: 'AI-Powered Network Monitoring',
        accent: 'Easy Setup, Intelligent Insights',
        intro: 'Empowering IT teams with end-to-end network monitoring for maximum efficiency.',
        points: ['Auto-discover your entire network', 'Automated Alerts & Root Cause Analysis', 'AI-Driven Actionable Insights for IT Leaders'],
      }}
      heading={<>Simplified Enterprise Monitoring, <span>with AI-Powered Precision!</span></>}
      lead={'Without AI, businesses face costly IT disruptions. Scout delivers real-time insights, predictive analytics, and automated responses for smooth operations.'}
      features={FEATURES}
      trialForm="9dbbb9ea-e768-4693-8e76-5e2450f56604"
      newsletterForm="196ddee1-8df8-49e1-b0f0-4ed055c5d9b0"
    />
  );
}
