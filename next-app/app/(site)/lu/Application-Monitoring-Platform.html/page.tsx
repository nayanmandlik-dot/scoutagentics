import type { Metadata } from 'next';
// Advert landing page. Only its own words are here; the layout is components/lu/MonitoringAdPage.
import MonitoringAdPage, { type AdFeature } from '@/components/lu/MonitoringAdPage';
import { AlertScreen, AssistantScreen, CloudScreen, DashboardScreen, OnboardScreen, ScoreScreen } from '@/components/lu/MonitoringScenes';
import TrialBanner from '@/components/sections/TrialBanner';

export const metadata: Metadata = {
  title: 'AI Driven Application Monitoring and Observability Platform',
  description: 'Tool Provides Real-Time Monitoring, Analysis, and Optimisation of Application’s Performance. Helps Boosting Customer Experience by Prompt Issue Resolution',
  keywords: 'ScouIT ,scoutitai,monitoring Intelligent ',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/Application-Monitoring-Platform.html' },
  other: { title: 'AI Driven Application Monitoring and Observability Platform' },
};

const FEATURES: AdFeature[] = [
  {
    id: 'automated-monitoring', link: 'Quick Onboarding', icon: 'bolt',
    title: 'Quick Onboarding',
    lead: 'Get Started Fast With Scout\'s Easy & Simplified Setup.',
    items: [
      { title: 'Simplified Integration', text: 'Enables easy integration and management of your applications and third party services reducing setup time and complexity.' },
      { title: 'Proactive App Health Monitoring', text: 'Check health, performance, uptime and connectivity state of SaaS apps, cloud services & other resources the network is reliant on.' },
      { title: 'Centralized Control', text: 'A unified perspective on the structure of applications, distributed end-to-end tracing, and performance evaluation.' },
      { title: 'Access Management', text: 'Controls user access, ensuring that only authorized users can manage particular applications.' },
    ],
    screen: <OnboardScreen />,
  },
  {
    id: 'intelligent-alerts', link: 'Visualize App Stack', icon: 'nodes',
    title: 'Visualize Application Stack',
    lead: 'Achieve Full Visibility With Scout, Which Addresses Performance Problems and Reduces Mean-Time-To-Repair.',
    items: [
      { title: 'Assess Application health', text: 'Quickly evaluate business KPIs, critical metrics, dependencies, and problems using alerts and error tracking tools.' },
      { title: 'End-To-End Distributed Tracing', text: 'Launch in minutes and visualize traces of your data immediately, with full authority over collection, retention, and costs.' },
      { title: 'Full Stack Observability', text: 'Get complete visibility in just a few minutes by using integrations, and enhance them with custom metrics tailored to your needs.' },
      { title: 'Tracking Deployments Automatically', text: 'Track requests, errors, and latency metrics for each code deployment, including built-in comparisons of code versions in a single console.' },
    ],
    screen: <CloudScreen />,
    banner: <TrialBanner title="Take Your First Step" lead={<>Experience <b>30 days</b> of <b>Fully Functional</b>, Free IT Monitoring</>} />,
  },
  {
    id: 'ai-Powered', link: 'Real-Time Monitoring', icon: 'pulse',
    title: 'Real-Time Application Monitoring',
    lead: 'End-to-End Application AI Observability, Troubleshooting, Simplified',
    items: [
      { title: 'Real-Time App Monitoring', text: 'Continuously monitor app’s health, app activity, optimize its performance, and detect problems early to protect customer experience and operational efficiency.' },
      { title: 'Automated Root-Cause Analysis', text: 'Review millions of metrics, events, and relationships instantly in your system to discover the underlying reasons for app issues.' },
      { title: 'Automated Observability Feature', text: 'Utilize distributed tracing to clarify complexity by mapping the journey of any service request.' },
      { title: 'Rapid Troubleshooting', text: 'Explore application map visuals to quickly find and analyze issues for quicker solutions.' },
    ],
    screen: <ScoreScreen score="RPI Score" />,
  },
  {
    id: 'AIDrivenInsights', link: 'Alerts & Notifications', icon: 'alert',
    title: 'Alerts & Notifications',
    lead: 'Customized Notifications to Keep You Ahead of Critical Issues',
    items: [
      { title: 'Thresholds & Warnings', text: 'Alerts when application performance thresholds are crossed, helping to prevent user impact and ensure consistent reliability.' },
      { title: 'Multi-Channel Alerts', text: 'Stay informed with email, SMS, and in-app alerts, no matter where you are regardless location or device.' },
      { title: 'Alert History', text: 'Track incidents and recurring issues with a detailed log to improve monitoring strategies.' },
      { title: 'Distributed Networks', text: 'Ensure seamless operations with instant alerts across multi-site networks.' },
    ],
    screen: <AlertScreen />,
    banner: <TrialBanner title="Effortless & Risk-Free" lead={<>Your IT Infrastructure, Monitored Free for <b>30 days</b> Try Now!</>} />,
  },
  {
    id: 'Dashboards1', link: 'AI-Driven Insights', icon: 'bulb',
    title: 'AI-Driven Insights',
    lead: 'Transforms Complex Observability Data into AI-powered Actionable Insights',
    items: [
      { title: 'Reliability Path Index RPI©', text: 'Index Provides service performance and effectiveness with clear, actionable reliability metrics.' },
      { title: 'Root-Cause Analysis of Error', text: 'Enhance the speed of investigations with intelligent links and pinpoint the root problem through root cause analysis.' },
      { title: 'Comparative Metrics', text: 'Evaluate reliability across timeframes, services, or locations to identify improvement areas.' },
      { title: 'Data-Driven Decision Making', text: 'Enables analysis of historical performance data for understanding trends, challenges, & making reliable decisions.' },
    ],
    screen: <AssistantScreen />,
  },
  {
    id: 'Dashboards', link: 'Dashboards & Reports', icon: 'gauge',
    title: 'Dashboards & Analytics',
    lead: 'All-in-One Interface For Real-Time Observability With Analytics',
    items: [
      { title: 'One Unified View for all', text: 'A single-pane view of business insights helps leaders assess network and application health without technical complexity.' },
      { title: 'Customizable Widgets', text: 'Tailor your dashboard templates with ease using drag-and-drop widgets to focus on the key metrics for your monitoring needs.' },
      { title: 'Interactive Charts', text: 'Enables personalization of dashboards, views, and charts to suit your preferences.' },
      { title: 'Multi-Device Support', text: 'Enables quick resolution with timely alerts, reducing downtime and meeting service level expectations.' },
    ],
    screen: <DashboardScreen />,
    banner: <TrialBanner title={<>Step Into <span>AI-Powered</span> IT Monitoring</>} lead={<>Fully functional for <b>30-Days.</b></>} />,
  },
];

export default function Page() {
  return (
    <MonitoringAdPage
      id="pg-Application-Monitoring-Platform"
      hero={{
        badge: 'USA\'s Provider-Trusted #1 Apps Observability Tool',
        title: 'AI-Powered Application Monitoring',
        accent: 'Easy Setup, Intelligent Insights',
        intro: '24/7 visibility into your health and performance of your Applications.',
        points: ['End-to-End App Visibility', 'Automated Alerts & Root Cause Analysis', 'Unified App Health Dashboard'],
      }}
      heading={<>Optimize Application Performance <span>with Real-Time Monitoring</span></>}
      lead={'Monitor Performance • Trace Requests • Detect Anomalies • Resolve Instantly • Scale Seamlessly'}
      features={FEATURES}
      trialForm="6a9feb7b-327a-4677-94c7-5334356540b3"
      newsletterForm="c9db6362-6cb5-448a-bc51-d74f235513ec"
    />
  );
}
