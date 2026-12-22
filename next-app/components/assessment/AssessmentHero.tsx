import './assessment-hero.css';
import Icon from '../ds/Icon';
import HubSpotForm from '../forms/HubSpotForm';
import { formCss } from './form-css';

const points = [
  { icon: 'search', text: 'Discover your AI readiness across key business areas.' },
  { icon: 'gauge', text: 'Identify high-impact opportunities for growth.' },
  { icon: 'shield', text: 'Get a personalized roadmap for responsible AI adoption.' },
] as const;

const logos = [
  { src: '/site/soc2.webp', alt: 'SOC 2 Type II Certified' },
  { src: '/Images/assessment/hipaa.png', alt: 'HIPAA Compliant' },
  { src: '/Images/assessment/iso.jpg', alt: 'ISO 42001' },
  { src: '/Images/assessment/AWSAdvancedTierServicesPartner.png', alt: 'AWS Partner Advanced Tier Services' },
  { src: '/Images/assessment/GenAI-Competency-badge-small.png', alt: 'AWS Partner Generative AI Competency' },
];

/**
 * Assessment page opening: the offer beside the request form, both the same height. The form's fields
 * come from HubSpot and are styled in form-css.ts.
 */
export function AssessmentHero() {
  return (
    <section className="as-hero">
      <div className="as-wrap as-grid">
        <div className="as-copy">
          <p className="as-pill">Agentic Transformation Assessment</p>
          <h1>Agentic Transformation <span>Assessment</span></h1>
          <p className="as-lead">Understand your AI readiness and unlock the next stage of transformation.</p>
          <ul className="as-points">
            {points.map((p) => <li key={p.icon}><i><Icon name={p.icon} /></i>{p.text}</li>)}
          </ul>
          <p className="as-offer">
            Get a full enterprise assessment of how your business can evolve into an agentic future in 6 weeks — <strong>Fully Funded by AWS!</strong>
          </p>
        </div>
        <div className="as-form">
          <h2>Welcome to Scout Assessment</h2>
          <p>Evaluate your organization&apos;s readiness for agentic AI.</p>
          <div className="as-form-slot"><HubSpotForm region="na1" portalId="46858200" formId="23c80599-d1b5-4a88-86fd-0aa32215aed3" cssRequired={formCss} /></div>
        </div>
      </div>
    </section>
  );
}

/** Certifications and partner badges, always one straight row. Sits inside the cards section so both share its background. */
export function AssessmentLogos() {
  return (
    <div className="as-logos">
      <ul className="as-wrap" aria-label="Certifications and partners">
        {logos.map((l) => <li key={l.alt}><img src={l.src} alt={l.alt} /></li>)}
      </ul>
    </div>
  );
}
