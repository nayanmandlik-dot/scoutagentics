type Item = { title: string; text: string };

type Props = {
  /** Section class: sets the background. */
  variant: 'automated-monitoring' | 'Intelligent-Alerts';
  /** Anchor the feature tabs scroll to. */
  id: string;
  icon: string;
  title: string;
  description: string;
  /** Accordion id, and the letter that keeps its panel ids unique on the page. */
  accordionId: string;
  panelKey: string;
  items: Item[];
  image: string;
  imageAlt: string;
  headerTag?: 'p' | 'div';
  /** Space between the icon and the title. */
  iconGap?: string;
};

const NUMBERS = ['One', 'Two', 'Three', 'Four'];

/** Landing page feature: heading, accordion and product image. */
export default function ProductFeature({ variant, id, icon, title, description, accordionId, panelKey, items, image, imageAlt, headerTag: Header = 'p', iconGap = '\u2002' }: Props) {
  return (
    <section className={variant}>
      <div className="container lu-container">
        <div id={id} className="row section-content justify-content-center py-3">
          <div className="commonSection_header features_heading text-center head_name_feature">
            <h2 className="commonSection_title feature-tag" style={{ fontSize: 'calc(20 + .75vw - 2.4px)!important' }}>
              <img src={icon} className="img-fluid features_heading img" alt="scheduling feature logo" />{iconGap}{title}
            </h2>
            <p className="heading-mob-text">{description}</p>
          </div>
          <div className="col-xl-5 col-lg-5 col-md-12 col-sm-12 d-flex flex-column justify-content-center text-left">
            <div className="feature-accordion-new">
              <div className="accordion accordion-flush feature-accordion-new" id={accordionId}>
                {items.map((item, i) => {
                  const panel = `flush-collapse${NUMBERS[i]}${panelKey}`;
                  const open = i === 0;
                  return (
                    <div key={panel} className="accordion-item mt-3">
                      <Header className="accordion-header main-feature">
                        <button className={open ? 'accordion-button' : 'accordion-button collapsed'} type="button" data-bs-toggle="collapse" data-bs-target={`#${panel}`} aria-expanded={open} aria-controls={panel}>
                          {item.title}
                        </button>
                      </Header>
                      <div id={panel} className={open ? 'accordion-collapse collapse show' : 'accordion-collapse collapse'} data-bs-parent={`#${accordionId}`}>
                        <div className="accordion-body">{item.text}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="col-xl-7 col-lg-7 col-md-12 col-sm-12 text-center align-items-center feature-section-image">
            <img src={image} className="section-image mb-3" alt={imageAlt} />
          </div>
        </div>
      </div>
    </section>
  );
}
