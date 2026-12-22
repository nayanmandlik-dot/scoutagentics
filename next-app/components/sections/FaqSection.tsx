import { FAQS, type Faq } from '../../data/faqs';

const NUMBERS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];

type Props = { items?: Faq[]; description?: string };

/** "Everything You Need to Know" accordion. */
export default function FaqSection({ items = FAQS, description = 'Get answers to common questions about Scout and our network monitoring platform.' }: Props) {
  return (
    <section className="faq-section-new">
      <div className="container">
        <div className="faq-header-new">
          <div className="faq-tag-new"><i className="fas fa-question-circle" aria-hidden="true"></i> <span>Frequently Asked Questions</span></div>
          <h2 className="success-section-title">Everything You Need to Know</h2>
          <p className="success-section-description">{description}</p>
        </div>
        <div className="faq-accordion-new">
          <div className="accordion" id="faqAccordionNew">
            {items.map((faq, i) => {
              const panel = `faqCollapse${NUMBERS[i]}`;
              const open = i === 0;
              return (
                <div key={panel} className="accordion-item faq-item-new">
                  <h2 className="accordion-header">
                    <button className={`accordion-button faq-question-new${open ? '' : ' collapsed'}`} type="button" data-bs-toggle="collapse" data-bs-target={`#${panel}`} aria-expanded={open} aria-controls={panel}>
                      <span>{faq.question}</span>
                    </button>
                  </h2>
                  <div id={panel} className={open ? 'accordion-collapse collapse show' : 'accordion-collapse collapse'} data-bs-parent="#faqAccordionNew">
                    <div className="accordion-body faq-answer-new"><p>{faq.answer}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
