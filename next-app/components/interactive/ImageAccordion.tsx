'use client';

import { useState } from 'react';

type Item = { title: string; text: string; image: string; large?: boolean };

const NUMBERS = ['One', 'Two', 'Three', 'Four'];

/** Accordion beside a picture: opening an item shows its picture. `index` keeps ids unique on the page. */
export default function ImageAccordion({ index, imageAlt, items }: { index: number; imageAlt: string; items: Item[] }) {
  const [image, setImage] = useState(items[0].image);
  const accordion = `accordionExample${index}`;
  return (
    <div className="main-location mt-5">
      <div className="row">
        <div className="col-md-6"><img id={`location-img-${index}`} src={image} alt={imageAlt} className="img-fluid mb-2" /></div>
        <div className="col-md-6 location-content">
          <div className="accordion" id={accordion}>
            {items.map((item, i) => {
              const panel = `collapse${NUMBERS[i]}${index}`;
              return (
                <div key={panel} className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#${panel}`} aria-expanded="false" aria-controls={panel} onClick={() => setImage(item.image)}>
                      <span className="faq-span">{item.title}</span>
                    </button>
                  </h2>
                  <div id={panel} className={i === 0 ? 'accordion-collapse collapse show' : 'accordion-collapse collapse'} data-bs-parent={`#${accordion}`}>
                    <div className="accordion-body"><p className={item.large ? 'faq-p' : undefined}>{item.text}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
