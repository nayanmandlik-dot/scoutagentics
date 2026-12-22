'use client';

import './industry-selector.css';
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import PlayInView from './PlayInView';
import { EnterpriseScene, FinOpsScene, HealthcareScene, ProvidersScene, RetailScene, StartupsScene } from './industry-scenes';

const INDUSTRIES = [
  { id: 'msp', Scene: ProvidersScene, color: '#38d5f5', icon: 'fa-solid fa-building', figure: '500+', unit: 'MSPs', title: 'Managed Service Providers', text: 'Deliver exceptional service with multi-tenant monitoring, automated SLA reporting, and white-label capabilities.', features: ['Multi-tenant dashboards', 'Automated SLA reports', 'White-label branding'], href: '/Solutions/ServiceProviderSolution.html', link: 'Learn More' },
  { id: 'retail', Scene: RetailScene, color: '#fbbf24', icon: 'fa-solid fa-cart-shopping', figure: '99.99%', unit: 'uptime', title: 'Retail & E-Commerce', text: 'Protect revenue during peak seasons by monitoring POS systems, payment gateways, and transaction flows.', features: ['Zero-downtime deployments', 'Real-time POS monitoring', 'Payment gateway alerts'], href: '/Solutions/RetailandE-commerce.html', link: 'Learn More' },
  { id: 'healthcare', Scene: HealthcareScene, color: '#ffa8c1', icon: 'fa-solid fa-heart', figure: '100%', unit: 'compliant', title: 'Healthcare & Life Sciences', text: 'HIPAA-compliant monitoring for patient care systems, prioritizing security and reliability.', features: ['HIPAA-ready monitoring', 'Critical system alerts', 'Audit trail reporting'], href: '/Solutions/HealthcareandLifeSciences.html', link: 'Learn More' },
  { id: 'finops', Scene: FinOpsScene, color: '#a8ffc4', icon: 'fa-solid fa-arrow-trend-up', figure: '40%', unit: 'cost savings', title: 'FinOps & Cost Optimization', text: 'Cut cloud costs by identifying waste, optimizing resources, and forecasting spend.', features: ['Real-time cost tracking', 'Resource rightsizing', 'Predictive budgeting'], href: '/Solutions/FinOpsAndCostOptimization.html', link: 'Learn More' },
  { id: 'enterprise', Scene: EnterpriseScene, color: '#cea8ff', icon: 'fa-solid fa-user-group', title: 'Enterprise Solutions', text: 'Scale monitoring across global infrastructure with enterprise-grade security, compliance, and dedicated support.', href: '/feature/eis.html', link: 'Explore Solutions' },
  { id: 'startups', Scene: StartupsScene, color: '#ffa8f1', icon: 'fa-solid fa-bolt', title: 'Startups & Scale-ups', text: 'Deploy in minutes, not months. Get production-ready monitoring that scales as you grow—without breaking the bank.', href: '/Solutions/ForStartupsusecase.html', link: 'Explore Solutions' },
];

/** Event Intelligence page, "Monitoring Solutions Built for Your Industry": choose an industry and the stage shows its scene and details. On phones each one opens in place. */
export default function IndustrySelector() {
  const [open, setOpen] = useState(INDUSTRIES[0].id);
  const pressed = useRef<{ button: HTMLElement; top: number } | null>(null);

  // On phones, closing the panel above would move the pressed button away from the finger; scroll by the same amount to keep it still.
  useLayoutEffect(() => {
    if (!pressed.current) return;
    const { button, top } = pressed.current;
    pressed.current = null;
    const moved = button.getBoundingClientRect().top - top;
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' });
  }, [open]);

  return (
    <section className="isel">
      <PlayInView className="isel-play">
        <div className="container">
          <div className="isel-head">
            <div className="isel-badge"><i className="fas fa-building" aria-hidden="true"></i><span>Industry Solutions</span></div>
            <h2>Monitoring Solutions Built for Your Industry</h2>
            <p className="isel-lead">{"Scout adapts to your industry's critical requirements—from protecting patient data in healthcare to maximizing uptime during Black Friday, or managing client SLAs for MSPs."}</p>
          </div>
          <div className="isel-grid">
            {INDUSTRIES.map(({ id, Scene, color, icon, figure, unit, title, text, features, href, link }) => {
              const on = id === open;
              return (
                <div key={id} className="isel-item" data-on={on || undefined} style={{ '--accent': color } as CSSProperties}>
                  <button
                    type="button"
                    className="isel-pick"
                    aria-expanded={on}
                    aria-controls={`industry-${id}`}
                    onClick={(e) => { pressed.current = { button: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top }; setOpen(id); }}
                  >
                    <span className="isel-icon"><i className={icon} aria-hidden="true"></i></span>
                    <span>{title}</span>
                  </button>
                  <div id={`industry-${id}`} className="isel-stage">
                    <div className="isel-art"><Scene /></div>
                    <div>
                      {figure && <p className="isel-figure"><b>{figure}</b> {unit}</p>}
                      <h3>{title}</h3>
                      <p className="isel-text">{text}</p>
                      {features && <ul>{features.map((f) => <li key={f}><i className="fas fa-check" aria-hidden="true"></i>{f}</li>)}</ul>}
                      <a href={href} className="isel-link">{link} <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
