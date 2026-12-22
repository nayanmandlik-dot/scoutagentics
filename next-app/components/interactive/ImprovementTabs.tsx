'use client';

import { Fragment, useState } from 'react';

type Tab = { label: string; icon: string; image: string; imageAlt: string; title: string; text: string };

/** Tabs beside a picture and text, on the AI feature page. */
export default function ImprovementTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="main-feature ki-improve" id="main-feature2" style={{ marginTop: '40px' }}>
      <div className="ki-improve-layout">
        <div className="feature-links ki-tabs">
          {tabs.map(({ label, icon }, i) => (
            <Fragment key={label}>
              {i > 0 && ' '}
              <a href="#" className={i === active ? 'btn-link-1 featuredbtn active-link' : 'btn-link-1 featuredbtn'} onClick={(e) => { e.preventDefault(); setActive(i); }}>
                <i className={icon} aria-hidden="true"></i> {label}
              </a>
            </Fragment>
          ))}
        </div>
        <div className="features ki-content">
          {tabs.map(({ label, image, imageAlt, title, text }, i) => (
            <div key={label} id={`main-feature2-feature${i + 1}`} className={i === active ? 'feature active' : 'feature'}>
              <div className="row align-items-center">
                <div className="col-md-6">
                  <div className="pad-r"><img src={image} className="img-fluid" alt={imageAlt} title={imageAlt} loading="lazy" /></div>
                </div>
                <div className="col-md-6">
                  <div className="pad-l">
                    <div className="pad-lo">
                      <p className="ki-tag">{label}</p>
                      <h3 className="location-content">{title}</h3>
                      <p className="location-content-describe">{text}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
