import '../ds/scout.css';
import './ad-page.css';
import { Fragment, type ReactNode } from 'react';
import { BookDemoButton } from '../ds/BookDemo';
import Icon, { type IconName } from '../ds/Icon';
import { RevealOnScroll } from '../ds/Motion';
import TestimonialDeck, { type Quote } from '../eis/TestimonialDeck';
import BackToTop from '../interactive/BackToTop';
import GtmNoScript from '../runtime/GtmNoScript';
import SiteScripts from '../runtime/SiteScripts';
import LandingCaseStudies from '../sections/LandingCaseStudies';
import LandingFaq from '../sections/LandingFaq';
import { SCRIPTS } from '../../lib/site-scripts';
import AdFooter from './AdFooter';
import AdHeader from './AdHeader';
import AdHero, { Rating } from './AdHero';
import FeatureStory from './FeatureStory';
import { OverviewScreen } from './MonitoringScenes';
import StandsOut from './StandsOut';
import TrialModal from './TrialModal';

export type AdFeature = {
  /** Anchor; the link row below the first section leads to it. */
  id: string;
  /** Its name in that link row. */
  link: string;
  icon: IconName;
  title: string;
  lead: string;
  items: { title: string; text: string }[];
  /** Its product screen, from MonitoringScenes. */
  screen: ReactNode;
  /** A free trial banner below it. */
  banner?: ReactNode;
};

type Props = {
  /** id of <main>, e.g. pg-network-monitoring. */
  id: string;
  hero: { badge: string; title: string; accent: string; intro: string; points: string[] };
  /** Heading and text above the link row. */
  heading: ReactNode;
  lead: string;
  features: AdFeature[];
  /** The page's name for the reliability score; see StandsOut. */
  index?: string;
  /** HubSpot forms: the free trial popup and the newsletter. */
  trialForm: string;
  newsletterForm: string;
};

const LINKS = [
  { href: '#RPI-ad', label: 'Features' },
  { href: '#why-choose-scouitIt', label: 'Why Scout' },
  { href: '#case-study', label: 'Case Study' },
  { href: '#testimonial', label: 'Testimonial' },
];

const QUOTES: Quote[] = [
  { quote: 'Thanks to Scout, we have gained insights and visibility into our network that other free tools simply couldn’t offer. We can now catch network issues in real-time that we used to overlook, allowing us to take proactive steps and keep our network running smoothly.', name: 'John Preston', role: 'CIO', photo: '/Images/Ad-marketing/John-testo.png', stars: 5 },
  { quote: 'With Scout’s automation and alerting capabilities, we have found it considerably easier to manage network problems by being alerted to warnings and errors in a timely manner. This helped us in maintaining a stable system.', name: 'Alex Muller', role: 'Senior Vice-president', photo: '/Images/Ad-marketing/testo2.svg', stars: 5 },
  { quote: 'Before Scout, we spent a lot of time looking through metrics, logs, and traces to understand user experience. Now, it only takes us minutes or even seconds. This has lowered our operational costs.', name: 'Ramesh Viswanathan', role: 'Senior Solution Architect', photo: '/Images/Ad-marketing/new-test-ai.png', stars: 5 },
  { quote: 'The AI and Automation tools were a big differentiator. Our team was fascinated by the software\'s ability to transform insights into action and streamline operations.', name: 'Luca Brown', role: 'Principal Architect', photo: '/Images/Ad-marketing/testo4.svg', stars: 5 },
  { quote: 'We\'ve found this monitoring system to be the finest we\'ve ever employed. It\'s incredibly intuitive. easy to use and offers a complete perspective on network devices and traffic flow.', name: 'Christian Tomlinson', role: 'Director of DevOps', photo: '/Images/Ad-marketing/Christian-testo.png', stars: 5 },
  { quote: 'The return on investment is the Scout\'s precise root cause analysis. It eliminates the blind spots by showing the exact source of the problem.', name: 'Mark Miller', role: 'IT-OPs Manager', photo: '/Images/Ad-marketing/testo6.svg', stars: 5 },
];

/**
 * The five monitoring advert pages (/lu/ai-observability.html, network-monitoring.html, network-observability-tool.html,
 * cloud-monitoring-platform.html, Application-Monitoring-Platform.html) in the site's dark design. They differ only in
 * the words, screens and forms they pass in; client stories, quotes and FAQ are the shared ones.
 */
export default function MonitoringAdPage({ id, hero, heading, lead, features, index, trialForm, newsletterForm }: Props) {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/agentstudio.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc"><AdHeader links={LINKS} /></div>
      <main className="pg pg-page adp" id={id}>
        <div className="ags-page-bg">
          <AdHero
            {...hero}
            note="Cancel Anytime. No Credit Card Required."
            trust={(
              <>
                <img src="/Images/Ad-marketing/ad-badge.svg" alt="Capterra Shortlist 2025 and Capterra Best Value 2025" />
                <Rating name="Capterra" score="4.5" />
                <Rating name="Trustpilot" score="4.6" />
              </>
            )}
          >
            <OverviewScreen />
          </AdHero>

          <section className="adp-intro" id="RPI-ad">
            <div className="sc-wrap">
              <h2>{heading}</h2>
              <p>{lead}</p>
              <nav aria-label="Features">
                {features.map((f) => <a key={f.id} href={`#${f.id}`}><i><Icon name={f.icon} /></i>{f.link}</a>)}
              </nav>
            </div>
          </section>

          {features.map(({ id: anchor, icon, title, lead: text, items, screen, banner }, i) => (
            <Fragment key={anchor}>
              <FeatureStory id={anchor} icon={icon} title={title} lead={text} items={items} flip={i % 2 === 1}>{screen}</FeatureStory>
              {banner}
            </Fragment>
          ))}

          <StandsOut index={index} />
          <LandingCaseStudies />
          <TestimonialDeck
            id="testimonial"
            title="Trusted by Businesses Worldwide"
            quotes={QUOTES}
            aside={(
              <div className="adp-clients">
                <h3 className="form-heading">Discover What Our Clients Have to Say</h3>
                <p>With a proven track record of delivering top-tier AI-driven Network observability solutions, we empower businesses to achieve seamless performance monitoring and optimization. Experience unparalleled reliability, efficiency, and actionable insights that drive success.</p>
              </div>
            )}
          />
          <LandingFaq />
        </div>
      </main>
      <AdFooter formId={newsletterForm} />
      <div className="sticky-contact-button-ad">
        <BookDemoButton className="sticky-button-ad">Book Scout Demo<Icon name="arrow" /></BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <TrialModal formId={trialForm} />
      <RevealOnScroll />
      <SiteScripts scripts={SCRIPTS.landing} />
    </>
  );
}
