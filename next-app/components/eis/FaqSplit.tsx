'use client';

import './faq-split.css';
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Icon from '../ds/Icon';
import FaqBubbles from './FaqBubbles';
import PlayInView from './PlayInView';

export type FaqItem = { question: string; answer: string };

/** The Event Intelligence page's questions. */
const FAQS: FaqItem[] = [
  { question: 'What makes Scout different from other monitoring platforms?', answer: 'Scout combines AI-powered predictive insights with comprehensive infrastructure observability in one unified platform. Instead of juggling multiple monitoring tools, you get unified logs, metrics, traces, and the Reliability Intelligence Index (RI²) in a single dashboard. Our AI doesn\'t just alert you—it predicts issues before they happen and recommends fixes.' },
  { question: 'How does Scout intelligence work?', answer: 'Scout uses advanced machine learning algorithms to analyze patterns in your infrastructure data. It learns from historical incidents, identifies anomalies, and predicts potential issues before they impact your services. The AI continuously improves its accuracy by learning from your environment\'s unique characteristics.' },
  { question: 'How do I get started with Scout', answer: 'Getting started is simple. Schedule a free RI² assessment with our team, and we\'ll analyze your infrastructure in just 5 minutes. No credit card required. Our team will guide you through the setup process and help you integrate Scout with your existing tools.' },
  { question: 'Do I need to replace my existing monitoring tools?', answer: 'No, Scout integrates seamlessly with your existing monitoring tools. We support integrations with popular platforms like Prometheus, Grafana, Datadog, New Relic, and more. You can use Scout alongside your current tools or gradually migrate as you see the value.' },
  { question: 'How much can I actually save with Scout', answer: 'Our customers typically see significant cost savings through reduced downtime, faster incident resolution, and optimized infrastructure. Many customers report saving $1-2M annually by preventing major incidents and reducing false alerts. The exact savings depend on your infrastructure size and current monitoring costs.' },
  { question: 'Is my data secure?', answer: 'Absolutely. Security is our top priority. Scout uses enterprise-grade encryption for data in transit and at rest. We\'re SOC 2 Type II certified and comply with GDPR, HIPAA, and other major compliance standards. Your data is never shared with third parties, and you maintain full control over your information.' },
  { question: 'Can I use Scout for compliance and SLA reporting?', answer: 'Yes, Scout provides comprehensive compliance and SLA reporting features. Our platform generates detailed reports for uptime, performance metrics, and incident tracking that meet the requirements of major compliance frameworks. The Reliability Intelligence Index (RI²) gives you a single metric to track service reliability across all your infrastructure.' },
];
/** Space kept clear at the top of the window for the fixed menu bar. */
const MENU = 110;

type Props = {
  items?: FaqItem[]; title?: string; lead?: string; id?: string;
  /** The button (className="fsplit-more") when it should not lead to the contact page. */
  action?: ReactNode;
};

/** The FAQ of every page (the defaults are the Event Intelligence page's): questions open one at a time beside two speech bubbles, the heading and a way to ask something else. */
export default function FaqSplit({ items = FAQS, title = 'Everything You Need to Know', lead, id, action }: Props) {
  const [open, setOpen] = useState<number | null>(0);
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
  };

  return (
    <section className="fsplit" id={id}>
      <PlayInView className="fsplit-play">
        <div className="fsplit-wrap">
          <div className="fsplit-grid">
            <div className="fsplit-side" data-reveal="">
              <FaqBubbles key={open} />
              <div>
                <p className="fsplit-kicker">Frequently Asked Questions</p>
                <h2>{title}</h2>
                {lead && <p className="fsplit-lead">{lead}</p>}
                {action ?? <a className="fsplit-more" href="/contact-us.html">Talk to an Expert<Icon name="arrow" /></a>}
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
