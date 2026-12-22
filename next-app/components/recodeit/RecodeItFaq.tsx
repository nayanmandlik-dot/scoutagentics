'use client';

import '../eis/faq-split.css';
import { useLayoutEffect, useRef, useState } from 'react';
import PlayInView from '../eis/PlayInView';
import { ConversionScene, DependencyScene, MaskingScene, OverviewScene, PerformanceScene } from './recodeit-faq-scenes';

const FAQS = [
  { Scene: OverviewScene, question: 'What is RecodeIT?', answer: 'RecodeIT helps teams analyze legacy COBOL applications, understand dependencies, identify performance issues, and plan improvements.' },
  { Scene: DependencyScene, question: 'How does RecodeIT help teams understand legacy code?', answer: 'RecodeIT provides code analysis, dependency mapping, application insights, and AI-assisted explanations to help developers understand existing applications.' },
  { Scene: PerformanceScene, question: 'Can RecodeIT help improve mainframe application performance?', answer: 'Yes. RecodeIT helps analyze job logs, CPU usage, and database calls to identify recurring issues and performance improvement opportunities.' },
  { Scene: ConversionScene, question: 'Does RecodeIT support COBOL code refactoring and conversion?', answer: 'RecodeIT helps teams analyze existing COBOL applications and plan upgrades, refactoring, and language conversion according to their business needs.' },
  { Scene: MaskingScene, question: 'How does RecodeIT protect sensitive company data?', answer: 'RecodeIT uses file masking to remove sensitive information before AI processing. Its approach is designed to prevent raw company data from being sent to AI.' },
];
/** Space kept clear at the top of the window for the fixed menu bar. */
const MENU = 110;

/** RecodeIT page FAQ, built like the Event Intelligence one: questions open one at a time beside a 3D scene that matches the open one. */
export default function RecodeItFaq() {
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
                <p className="fsplit-lead">Get answers to common questions about RecodeIT, our legacy analysis approach, and how we protect your data.</p>
              </div>
              <div className="fsplit-scenes">
                {FAQS.map(({ Scene, question }, i) => <div key={question} data-on={i === scene || undefined}><Scene /></div>)}
              </div>
            </div>
            <div className="fsplit-list">
              {FAQS.map(({ question, answer }, i) => (
                <div key={question} className="fsplit-item" data-on={i === open || undefined}>
                  <h3>
                    <button type="button" aria-expanded={i === open} aria-controls={`recodeit-faq-${i + 1}`} onClick={(e) => press(i, e.currentTarget)}>
                      <span>{question}</span>
                      <span className="fsplit-plus" aria-hidden="true"></span>
                    </button>
                  </h3>
                  <div id={`recodeit-faq-${i + 1}`} className="fsplit-answer"><div><p>{answer}</p></div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
