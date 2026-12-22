'use client';

import './faq-split.css';
import { useLayoutEffect, useRef, useState } from 'react';
import PlayInView from './PlayInView';
import { GetStartedScene, IntegrationsScene, IntelligenceScene, ReportingScene, SavingsScene, SecurityScene, UnifiedScene } from './faq-scenes';

const FAQS = [
  { Scene: UnifiedScene, question: 'What makes Scout different from other monitoring platforms?', answer: 'Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Intelligence Index (RI²) in a single dashboard. Our AI doesn\'t just alert you—it predicts issues before they happen and recommends fixes.' },
  { Scene: IntelligenceScene, question: 'How does Scout intelligence work?', answer: 'Scout uses advanced machine learning algorithms to analyze patterns in your infrastructure data. It learns from historical incidents, identifies anomalies, and predicts potential issues before they impact your services. The AI continuously improves its accuracy by learning from your environment\'s unique characteristics.' },
  { Scene: GetStartedScene, question: 'How do I get started with Scout', answer: 'Getting started is simple. Schedule a free RI² assessment with our team, and we\'ll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools.' },
  { Scene: IntegrationsScene, question: 'Do I need to replace my existing monitoring tools?', answer: 'No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.' },
  { Scene: SavingsScene, question: 'How much can I actually save with Scout', answer: 'Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.' },
  { Scene: SecurityScene, question: 'Is my data secure?', answer: 'Absolutely. Security is our top priority. Scout uses enterprise-grade encryption for data in transit and at rest. We\'re SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information.' },
  { Scene: ReportingScene, question: 'Can I use Scout for compliance and SLA reporting?', answer: 'Yes, Scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Intelligence Index (RI²) gives you a single metric to track service reliability across all your infrastructure.' },
];
/** Space kept clear at the top of the window for the fixed menu bar. */
const MENU = 110;

/** Event Intelligence page, "Everything You Need to Know": questions open one at a time beside a 3D scene that matches the open one. */
export default function FaqSplit() {
  const [open, setOpen] = useState<number | null>(0);
  const [scene, setScene] = useState(0);
  const pressed = useRef<HTMLElement | null>(null);

  // Closing a long answer above can pull the pressed question up under the menu bar; bring it back into view.
  useLayoutEffect(() => {
    const top = pressed.current?.getBoundingClientRect().top ?? MENU;
    pressed.current = null;
    if (top < MENU) window.scrollBy({ top: top - MENU, behavior: 'instant' });
  }, [open]);

  const press = (i: number, button: HTMLElement) => {
    pressed.current = button;
    setOpen(open === i ? null : i);
    setScene(i);
  };

  return (
    <section className="fsplit">
      <PlayInView className="fsplit-play">
        <div className="container">
          <div className="fsplit-grid">
            <div className="fsplit-side">
              <div>
                <div className="fsplit-badge"><i className="fas fa-question-circle" aria-hidden="true"></i><span>Frequently Asked Questions</span></div>
                <h2>Everything You Need to Know</h2>
                <p className="fsplit-lead">Get answers to common questions about Scout and our network monitoring platform.</p>
              </div>
              <div className="fsplit-scenes">
                {FAQS.map(({ Scene, question }, i) => <div key={question} data-on={i === scene || undefined}><Scene /></div>)}
              </div>
            </div>
            <div className="fsplit-list">
              {FAQS.map(({ question, answer }, i) => (
                <div key={question} className="fsplit-item" data-on={i === open || undefined}>
                  <h3>
                    <button type="button" aria-expanded={i === open} aria-controls={`faq-${i + 1}`} onClick={(e) => press(i, e.currentTarget)}>
                      <span>{question}</span>
                      <span className="fsplit-plus" aria-hidden="true"></span>
                    </button>
                  </h3>
                  <div id={`faq-${i + 1}`} className="fsplit-answer"><div><p>{answer}</p></div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
