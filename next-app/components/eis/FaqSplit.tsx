'use client';

import './faq-split.css';
import { useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react';
import PlayInView from './PlayInView';
import { GetStartedScene, IntegrationsScene, IntelligenceScene, ReportingScene, SavingsScene, SecurityScene, UnifiedScene } from './faq-scenes';

export type FaqItem = { Scene: ComponentType; question: string; answer: string };

/** The Event Intelligence page's questions. */
const FAQS: FaqItem[] = [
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

type Props = { items?: FaqItem[]; lead?: string };

/** "Everything You Need to Know", used on the Event Intelligence page (the defaults) and the homepage: questions open one at a time beside a 3D scene that matches the open one. */
export default function FaqSplit({ items = FAQS, lead = 'Get answers to common questions about Scout and our network monitoring platform.' }: Props) {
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
        <div className="fsplit-wrap">
          <div className="fsplit-grid">
            <div className="fsplit-side" data-reveal="">
              <div>
                <div className="fsplit-badge"><svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM169.8 165.3c7.9-22.3 29.1-37.3 52.8-37.3h58.3c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24V250.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1H222.6c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.7 14.6s-19-18.2-14.6-30.7l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" /></svg><span>Frequently Asked Questions</span></div>
                <h2>Everything You Need to Know</h2>
                <p className="fsplit-lead">{lead}</p>
              </div>
              <div className="fsplit-scenes">
                {items.map(({ Scene, question }, i) => <div key={question} data-on={i === scene || undefined}><Scene /></div>)}
              </div>
            </div>
            <div className="fsplit-list" data-reveal="" style={{ '--i': 1 } as CSSProperties}>
              {items.map(({ question, answer }, i) => (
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
