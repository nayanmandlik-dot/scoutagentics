import type { Metadata } from 'next';
// Network observability platform advert landing page, built from the parts of the monitoring advert pages (components/lu).
// Its own: one picture for every point of the four features, three quotes, and the full site footer.
import '@/components/ds/scout.css';
import '@/components/lu/ad-page.css';
import { BookDemoButton } from '@/components/ds/BookDemo';
import Icon, { type IconName } from '@/components/ds/Icon';
import { RevealOnScroll } from '@/components/ds/Motion';
import TestimonialDeck, { type Quote } from '@/components/eis/TestimonialDeck';
import BackToTop from '@/components/interactive/BackToTop';
import AdHeader from '@/components/lu/AdHeader';
import AdHero from '@/components/lu/AdHero';
import FeatureStory from '@/components/lu/FeatureStory';
import { DashboardScreen, OverviewScreen } from '@/components/lu/MonitoringScenes';
import { AccessScreen, AlertLogScreen, CatalogScreen, ChannelsScreen, ChartScreen, CompareScreen, ControlScreen, DevicesScreen, HealthScreen, HistoryScreen, IndexScreen, RulesScreen, ThresholdScreen, TrendScreen, WidgetScreen } from '@/components/lu/PlatformScenes';
import StandsOut from '@/components/lu/StandsOut';
import TrialModal from '@/components/lu/TrialModal';
import GtmNoScript from '@/components/runtime/GtmNoScript';
import SiteScripts from '@/components/runtime/SiteScripts';
import FaqSection from '@/components/sections/FaqSection';
import TrialBanner from '@/components/sections/TrialBanner';
import SiteFooter from '@/components/site/SiteFooter';
import { MONITORING_FAQS } from '@/data/faqs';
import { SCRIPTS } from '@/lib/site-scripts';

export const metadata: Metadata = {
  title: 'Scout - Premier Network Observability Platform for Enhanced Insights',
  description: "Experience seamless network observability with Scout,a robust platform designed to enhance your IT infrastructure's visibility and performance.Discover insights that drive efficiency and reliability today!",
  keywords: 'ScouIT ,scoutitai',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/network-observability-platform.html' },
  other: { title: 'Scout -Premier Network Observability Platform for Enhanced Insights' },
};

const QUOTES: Quote[] = [
  { quote: 'Unique to Scout, our proprietary Reliability Path Index© shows you both the real-time and historical resilience of your business services, providing you the metrics to make decisions, triage adjustments, and quality improvements over time.', name: 'IT Application Analyst', role: 'National Retail Chain', initials: 'NRC', stars: 5 },
  { quote: 'We switched to the RPI(c) score to improve customer experience. Within a month, we found a key issue causing 50% of our problems. A simple change improved our daily score by 5 points. Now, we’re rolling out RPI(c) to our top 5 applications.', name: 'IT Ops Manager', role: 'Canadian Financial Services', initials: 'CFS', stars: 5 },
  { quote: 'What initially struck me is that the formula driving RPI(c) is surprisingly simple but highly accurate. I am mad at myself for not coming up with it, but now it is our continuous improvement standard', name: 'CIO', role: 'Fortune 100 Pharma', initials: 'CIO', stars: 5 },
];

const HIGHLIGHTS: { icon: IconName; name: string; title: string }[] = [
  { icon: 'pulse', name: 'Simplified Analytics', title: 'Get Support for Simplified Analytics' },
  { icon: 'bolt', name: 'Fast Setup', title: 'Quick Installation Assistance' },
  { icon: 'award', name: 'Instant Savings', title: 'Instant Savings Through Support Services' },
  { icon: 'chat', name: '24x7 Support', title: '24/7 Customer Service' },
];

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/agentstudio.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <AdHeader
          trial="Start Free Trial"
          demo="Book a Demo"
          links={[
            { href: '#RPI-ad', label: 'Features' },
            { href: '#why-choose-scouitIt', label: 'Why Scout' },
            { href: '#testomonial', label: 'Testimonial' },
            { href: '#integration', label: 'Integration' },
            { href: '#FAQ', label: 'FAQs' },
          ]}
        />
      </div>
      <main className="pg pg-page adp" id="pg-network-observability-platform">
        <div className="ags-page-bg">
          <AdHero
            title="Rapid Onboarding,"
            accent="Streamlined Monitoring"
            intro="Get up and running fast with Scout's easy setup, and enjoy simplified, effective monitoring for your network and applications."
            points={['30-Days Free Trial', 'No credit card required']}
            trial="Start Free Trial"
            demo="Book a Scout Demo"
            trust={(
              <>
                <img src="/Images/Ad-marketing/capterra-shortlist-2024.svg" alt="Capterra Shortlist 2024" />
                <img src="/Images/Ad-marketing/capterra2.svg" alt="Capterra award badge" />
                <img src="/Images/Ad-marketing/capterra3.svg" alt="Capterra rating" />
              </>
            )}
          >
            <OverviewScreen />
          </AdHero>

          <FeatureStory
            id="RPI-ad"
            icon="gauge"
            title="Reliability Path Index©"
            lead="Advanced Reliability Path Index© for Accurate Performance Measurement"
            items={[
              { title: 'Service Reliability Scores', text: 'Provides clear and actionable scores that reflect the performance and reliability of your services, helping you understand their effectiveness.' },
              { title: 'Trend Analysis', text: 'Analyzes performance trends over time, providing insights into patterns and helping you proactively address reliability issues before they escalate.' },
              { title: 'Comparative Metrics', text: 'Enables you to compare service reliability across timeframes, services, or locations, identifying gaps and areas needing improvement.' },
              { title: 'Historical Data', text: 'Provides historical performance data, enabling analysis of long-term trends, understanding challenges, and making data-driven decisions for future reliability.' },
            ]}
          >
            {[<IndexScreen key="0" />, <TrendScreen key="1" />, <CompareScreen key="2" />, <HistoryScreen key="3" />]}
          </FeatureStory>

          <FeatureStory
            id="dashboard"
            icon="layers"
            title="Dashboard"
            lead="All-in-One Interface for Real-Time Monitoring and Insights"
            items={[
              { title: 'Unified View', text: 'Gives you a comprehensive overview of all network and application data in a single interface, making it easy to monitor everything at a glance.' },
              { title: 'Customizable Widgets', text: 'Allows you to configure widgets to display the most relevant metrics, tailoring the dashboard to your specific monitoring needs' },
              { title: 'Interactive Charts', text: 'Provides visual representations of data with interactive capabilities, enabling you to drill down into specific metrics for deeper analysis.' },
              { title: 'Multi-Device Support', text: 'Enables swift resolution by delivering timely, detailed alerts, minimizing downtime, and ensuring applications meet service level expectations.' },
            ]}
            flip
          >
            {[<DashboardScreen key="0" />, <WidgetScreen key="1" />, <ChartScreen key="2" />, <DevicesScreen key="3" />]}
          </FeatureStory>

          <FeatureStory
            id="alerts"
            icon="bell"
            title="Alerts"
            lead="Customized Notifications to Keep You Ahead of Critical Issues"
            items={[
              { title: 'Threshold-Based Notifications', text: 'Alerts you when application performance crosses thresholds, allowing you to address issues before they affect users and ensuring consistent reliability.' },
              { title: 'Custom Alert Rules', text: "Allows you to set specific conditions for alerts, ensuring you're always informed about critical network and application issues." },
              { title: 'Multi-Channel Alerts', text: 'Offers flexible notification options via email, SMS, or in-app alerts, ensuring you stay informed regardless of location or device' },
              { title: 'Alert History', text: 'Maintains a detailed log of past alerts, allowing you to review incidents, track recurring issues, and refine your monitoring strategies' },
            ]}
          >
            {[<ThresholdScreen key="0" />, <RulesScreen key="1" />, <ChannelsScreen key="2" />, <AlertLogScreen key="3" />]}
          </FeatureStory>

          <FeatureStory
            id="integration"
            icon="cube"
            title="Application Management"
            lead="Centralized Control for Efficient Application Oversight"
            items={[
              { title: 'Simplified Integration', text: 'Enables easy integration and management of your applications within the monitoring system, reducing setup time and complexity.' },
              { title: 'Centralized Control', text: 'Offers a single interface to manage all applications, simplifying administration and ensuring consistent performance monitoring.' },
              { title: 'Health Monitoring', text: 'Constantly tracks the health of your applications, providing real-time insights and alerts to ensure optimal performance.' },
              { title: 'Access Management', text: 'Allows you to control user access and permissions, ensuring that only authorized personnel can manage or view specific applications.' },
            ]}
            flip
          >
            {[<CatalogScreen key="0" />, <ControlScreen key="1" />, <HealthScreen key="2" />, <AccessScreen key="3" />]}
          </FeatureStory>

          <StandsOut />
          <TestimonialDeck
            id="testomonial"
            title="Testimonial"
            quotes={QUOTES}
            aside={<div className="adp-clients"><h3 className="form-heading">Discover what customers are saying about Scout</h3></div>}
          />
          <FaqSection id="FAQ" title="FAQs" items={MONITORING_FAQS} />
          <TrialBanner title="Simplify your Network Monitoring with Scout" lead="Affordable cloud intelligence at your fingertips" demo="Book a Scout Demo" points={[]} />

          <section className="mobile-align adp-quick" aria-label="What you get">
            <ul className="sc-wrap">{HIGHLIGHTS.map(({ icon, name, title }) => <li key={name} title={title}><Icon name={icon} />{name}</li>)}</ul>
          </section>
        </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button-ad">
        <BookDemoButton className="sticky-button-ad">Book a Scout Demo<Icon name="arrow" /></BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <TrialModal formId="28c58b91-7889-4a41-80df-82256958f67e" />
      <RevealOnScroll />
      <SiteScripts scripts={SCRIPTS.landing} />
    </>
  );
}
