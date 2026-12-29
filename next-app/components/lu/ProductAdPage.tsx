import '../ds/scout.css';
import '../agent-studio/fix-story.css';
import '../assessment/assessment-hero.css';
import './agent-workforce.css';
import type { ReactNode } from 'react';
import { formCss } from '../assessment/form-css';
import Icon from '../ds/Icon';
import { RevealOnScroll } from '../ds/Motion';
import GtmNoScript from '../runtime/GtmNoScript';
import SiteScripts from '../runtime/SiteScripts';
import { SCRIPTS } from '../../lib/site-scripts';
import { BookButton } from './CtaButtons';
import LeadForm from './LeadForm';
import LuHeader from './LuHeader';
import McSprite from './McSprite';
import StickyCta from './StickyCta';

/** The assessment form's look, with the button's arrow next to this form's shorter "Submit". */
const FORM_CSS = `${formCss}
.hs-button.primary, input[type=submit].hs-button { background-position: calc(50% + 42px) 50%, 0 0 !important; padding-right: 48px !important; }`;

type Props = {
  /** Start of the page's ids: mc-top, mc-contact, mc-form-card… The campaign's tracking refers to them. */
  ids: 'mc' | 'rl';
  /** Class for the page's own styles. */
  className?: string;
  /** Click event for the data layer and the data attribute of the booking buttons. */
  book: { event: string; attr: `data-${string}` };
  links: { href: string; label: string }[];
  /** Header button; opens the booking popup. */
  action: string;
  hero: {
    eyebrow: string; title: string; accent?: string; lead: string; points: string[];
    /** Hero button, repeated in the bar at the bottom of small screens. */
    action: string;
    art: ReactNode;
  };
  contact: { title: ReactNode; lead: string; steps: string[]; formTitle: string };
  /** Line in the footer. */
  footer: string;
  formEvents: { start: string; submit: string };
  /** The sections between the hero and the form. */
  children: ReactNode;
};

/**
 * Frame of the product campaign pages in the site's dark design (/lu/agentic-ai-workforce.html,
 * mission-control-ai-workforce.html, recodeit-cobol-modernization.html): header, hero, lead form, footer and mobile bar.
 * Campaign rules: no outbound links; every button books a call or leads to the form, and is sent to the data layer.
 */
export default function ProductAdPage({ ids, className = '', book, links, action, hero, contact, footer, formEvents, children }: Props) {
  return (
    <>
      {/* DM Sans is only for the labels inside the animated drawings, as on the Agent Studio page */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,600&display=swap" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/agentstudio.css" />
      <link rel="stylesheet" href="/lu/css/agentic-ai-workforce.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <GtmNoScript />

      {/* mc-page: the drawings' styles are tied to it. The header, menu and bar use the mc- class names on every page. */}
      <div className={`mc-page awf ${className}`}>
        <McSprite />
        <div className="sc"><LuHeader p="mc" brandHref="#" links={links} cta={{ label: action, ...book }} /></div>

        <main className="pg pg-page" id={`${ids}-main`}>
          <div className="ags-page-bg">
            <section className="ags-hero" id={`${ids}-top`} aria-labelledby={`${ids}-hero-title`}>
              <div className="container">
                <div className="row align-items-center g-5">
                  <div className="col-lg-6 col-12 ags-hero-copy">
                    <div className="ags-hero-badge">
                      <span className="ags-badge-dot" aria-hidden="true" />
                      <h1 className="ags-badge-text">{hero.eyebrow}</h1>
                    </div>
                    <h2 className="ags-hero-headline" id={`${ids}-hero-title`}>{hero.title}{hero.accent && <> <span className="ags-hero-accent">{hero.accent}</span></>}</h2>
                    <p className="ags-hero-description">{hero.lead}</p>
                    <ul className="ags-hero-points" aria-label="Key points">
                      {hero.points.map((point) => (
                        <li key={point} className="ags-hero-point"><span className="ags-point-icon" aria-hidden="true"><Icon name="check" /></span><span>{point}</span></li>
                      ))}
                    </ul>
                    <div className="ags-hero-buttons">
                      <BookButton className="btn ags-btn-primary" {...book} where="hero">{hero.action}<Icon name="arrow" /></BookButton>
                    </div>
                  </div>
                  <div className="col-lg-6 col-12 ags-hero-visual">{hero.art}</div>
                </div>
              </div>
            </section>

            {children}

            <section className="awf-contact" id={`${ids}-contact`} aria-labelledby={`${ids}-final-title`}>
              <div className="as-wrap as-grid">
                <div className="as-copy">
                  <h2 id={`${ids}-final-title`}>{contact.title}</h2>
                  <p className="as-lead">{contact.lead}</p>
                  <ol className="as-points" aria-label="What happens next">
                    {contact.steps.map((step, i) => <li key={step}><i aria-hidden="true">{i + 1}</i>{step}</li>)}
                  </ol>
                </div>
                <div className="as-form" id={`${ids}-form-card`}>
                  <h3 className="form-heading" id={`${ids}-form-title`}>{contact.formTitle}</h3>
                  <p>Tell us about your project and we will be in touch.</p>
                  <div className="as-form-slot"><div id={`${ids}-hs-form`} /></div>
                </div>
              </div>
            </section>
          </div>
        </main>

        <footer className="sc awf-foot">
          <img src="/Images/Scout-footer.webp" alt="Scout" width={378} height={125} />
          <p>{footer}</p>
          <p>&copy; 2026 Scout. All rights reserved.</p>
        </footer>

        {/* Mobile bar: appears after the hero, hides while the form is on screen */}
        <StickyCta p="mc" hero={`${ids}-top`} card={`${ids}-form-card`}>
          <BookButton className="mc-btn" {...book} where="sticky">{hero.action}<Icon name="arrow" /></BookButton>
        </StickyCta>
      </div>

      <RevealOnScroll />
      <LeadForm target={`${ids}-hs-form`} events={formEvents} cssRequired={FORM_CSS} />
      <SiteScripts scripts={SCRIPTS.campaign} />
    </>
  );
}
