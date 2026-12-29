import type { Metadata } from 'next';
// Advert landing page. Only its own words are here; the layout is components/lu/MonitoringAdPage.
import MonitoringAdPage, { type AdFeature } from '@/components/lu/MonitoringAdPage';
import { AlertScreen, AssistantScreen, CloudScreen, DashboardScreen, OnboardScreen, ScoreScreen } from '@/components/lu/MonitoringScenes';
import TrialBanner from '@/components/sections/TrialBanner';

export const metadata: Metadata = {
  title: 'Cloud & Infrastructure Monitoring | Maximize Uptime & Performance',
  description: 'Monitor your cloud and infrastructure in real-time with AI Driven advanced analytics, automated alerts, and 24/7 performance tracking. Start Free 30 Days Trial, Today! ',
  keywords: 'ScouIT ,scoutitai,monitoring Intelligent ',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/cloud-monitoring-platform.html' },
  other: { title: 'Cloud & Infrastructure Monitoring | Maximize Uptime & Performance' },
};

const FEATURES: AdFeature[] = [
  {
    id: 'automated-monitoring', link: 'Quick Onboarding', icon: 'bolt',
    title: 'Quick Onboarding',
    lead: 'Get Started Fast With Scout\'s Easy & Simplified Setup',
    items: [
      { title: 'Instant Setup', text: 'Start monitoring in minutes with a simple setup process. A simple, intuitive dashboard guides you through the setup, making it easy for even non-technical users to get started.' },
      { title: 'Automatic System Discovery', text: 'Check network health, performance, uptime and connectivity state of SaaS apps, cloud services & other resources the network is reliant on.' },
      { title: 'Centralized Control', text: 'Monitor and manage your entire IT ecosystem—including cloud services, servers, applications, and containers—from one centralized interface.' },
      { title: 'Unified Security', text: 'Controls user access, ensuring that only authorized users can manage particular applications.' },
    ],
    screen: <OnboardScreen />,
  },
  {
    id: 'intelligent-alerts', link: 'Visualize Network', icon: 'nodes',
    title: 'Visualize Network',
    lead: 'Get a comprehensive, 360-degree view of your entire IT infrastructure, enabling better control and faster decision-making.',
    items: [
      { title: 'Centralized Monitoring', text: 'Monitor cloud, servers, applications, and containers in one unified view.' },
      { title: 'Comprehensive Insights', text: 'Access real-time data on system health and performance across all environments.' },
      { title: 'Cross-Platform Insights', text: 'Seamlessly manage both cloud and on-premise systems without switching tools.' },
      { title: 'Tracking Deployments Automatically', text: 'Track requests, errors, and latency metrics for each code deployment, including built-in comparisons of code versions in a single console.' },
    ],
    screen: <CloudScreen />,
    banner: <TrialBanner title="Take Your First Step" lead={<>Experience <b>30 days</b> of <b>Fully Functional</b>, Free IT Monitoring</>} />,
  },
  {
    id: 'ai-Powered', link: 'Real-Time Monitoring', icon: 'pulse',
    title: 'Automated Monitoring',
    lead: 'End-to-End Cloud & Infra Monitoring, Troubleshooting, Simplified',
    items: [
      { title: '24/7 Monitoring', text: 'Continuously track the performance and health of your cloud infrastructure around the clock, ensuring no issues go unnoticed.' },
      { title: 'Automated Root-Cause Analysis', text: 'Review millions of metrics, events, and relationships instantly in your system to discover the underlying reasons for app issues.' },
      { title: 'Instant Detection of Issues', text: 'Detect and fix performance bottlenecks, system failures, or security breaches as they happen, preventing potential downtime.' },
      { title: 'Improved Troubleshooting', text: 'Quickly pinpoint issues by having all relevant system data in one place, enabling faster resolution and reducing downtime.' },
    ],
    screen: <ScoreScreen score="RPI Score" />,
  },
  {
    id: 'AIDrivenInsights', link: 'Alerts & Notifications', icon: 'alert',
    title: 'Smart Alerts & Notifications',
    lead: 'Customized Notifications to Keep You Ahead of Critical Issues',
    items: [
      { title: 'Tailored Alerts to Fit Your Needs', text: 'Customize alerts based on specific thresholds, metrics, and conditions that matter most to your infrastructure and Ops.' },
      { title: 'Multi-Channel Alerts', text: 'Stay informed with email, SMS, and in-app alerts, no matter where you are regardless location or device.' },
      { title: 'Alert History', text: 'Track incidents and recurring issues with a detailed log to improve monitoring strategies.' },
      { title: 'Real-Time Notifications', text: 'Receive instant notifications on critical issues like performance drops, outages, or security threats, ensuring quick resolution anytime, anywhere.' },
    ],
    screen: <AlertScreen />,
    banner: <TrialBanner title="Effortless & Risk-Free" lead={<>Your IT Infrastructure, Monitored Free for <b>30 days</b> Try Now!</>} />,
  },
  {
    id: 'Dashboards1', link: 'AI-Driven Insights', icon: 'bulb',
    title: 'AI-Driven Insights',
    lead: 'Transforms Complex Observability Data into AI-powered Actionable Insights',
    items: [
      { title: 'Predictive Analytics', text: 'Use AI to anticipate potential issues before they occur, allowing for proactive action and avoiding disruptions.' },
      { title: 'Anomaly Detection', text: 'Identify unusual patterns and deviations in performance automatically, helping you catch problems early.' },
      { title: 'Resource Optimization', text: 'AI helps optimize resource usage, ensuring efficient allocation and preventing over-provisioning or under-utilization.' },
      { title: 'Automated Trend Analysis', text: 'Leverage AI to analyze historical data and identify trends that drive informed decision-making for infrastructure planning.' },
    ],
    screen: <AssistantScreen />,
  },
  {
    id: 'Dashboards', link: 'Dashboards & Reports', icon: 'gauge',
    title: 'Dashboards & Analytics',
    lead: 'All-in-One Interface For Real-Time Observability With Analytics',
    items: [
      { title: 'Custom Dashboards', text: 'A single-pane view - Tailor dashboards to focus on the most important metrics for your business goals.' },
      { title: 'Customizable Widgets', text: 'Tailor your dashboard templates with ease using drag-and-drop widgets to focus on the key metrics for your monitoring needs.' },
      { title: 'Interactive Charts', text: 'Enables personalization of dashboards, views, and charts to suit your preferences.' },
      { title: 'Real-Time Analytics', text: 'Access up-to-date data and insights on system health, performance, and usage to make informed decisions instantly.' },
    ],
    screen: <DashboardScreen />,
    banner: <TrialBanner title={<>Step Into <span>AI-Powered</span> IT Monitoring</>} lead={<>Fully functional for <b>30-Days.</b></>} />,
  },
];

export default function Page() {
  return (
    <MonitoringAdPage
      id="pg-cloud-monitoring-platform"
      hero={{
        badge: 'USA\'s Provider-Trusted #1 Cloud based Infra Monitoring Tool',
        title: 'Cloud Infrastructure Monitoring',
        accent: 'Easy Setup. AI-Powered. Intelligent Insights',
        intro: 'Always-on monitoring for your cloud-based IT environment 24/7.',
        points: ['Auto-discover your entire Infrastructure.', 'Real-time Alerts & Root Cause Analysis', 'Optimize Cost & Efficiency'],
      }}
      heading={<>AI-Powered Cloud Infrastructure Monitoring <span>for Peak Performance</span></>}
      lead={'Monitor Resources • Detect Anomalies • Automate Workflows • Optimize Performance • Scale Confidently'}
      features={FEATURES}
      trialForm="36d0def0-e740-4b44-8faa-fb22569fe49a"
      newsletterForm="58c83877-f359-4b1a-8708-e87484554823"
    />
  );
}
