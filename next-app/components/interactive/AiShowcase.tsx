'use client';

import { useEffect, useRef, useState } from 'react';
import { whenScriptsReady } from '../runtime/SiteScripts';

type Slick = { slick: (options: object) => void; on: (event: string, handler: (e: Event, slick: unknown, index: number) => void) => void };

declare global {
  interface Window { jQuery?: (el: Element) => Slick }
}

const SLIDES = [
  { image: 'Operation01', alt: 'Refinement Cycles', title: 'Continuous Improvement Cycles', text: 'Integrates with ITIL methodologies, supporting ongoing service improvements through structured feedback loops.' },
  { image: 'Operation02', alt: 'Enhanced Mponitoring', title: 'Streamline Your Network with Advanced Monitoring', text: 'Effortlessly manage and monitor your entire IT infrastructure in real time with our intuitive, user-friendly dashboard' },
  { image: 'Operation03', alt: 'Seamless Monitoring', title: 'Seamless Mobile Insights at Your Fingertips', text: 'Access real-time data and manage your network effortlessly from anywhere with our powerful mobile monitoring tools.' },
  { image: 'Operation04', alt: 'Instant Analytics', title: 'Real-Time Data, Anytime, Anywhere', text: 'Empower your business decisions with live analytics and seamless mobile connectivity for on-the-go monitoring.' },
  { image: 'Operation05', alt: 'Crucial Metrics', title: 'Stay Connected to Critical Metrics', text: 'Gain immediate visibility into performance and data trends through a dynamic, user-friendly interface' },
];

/** Picture slider (slick) with a caption that follows the current picture. */
export default function AiShowcase() {
  const slider = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    whenScriptsReady().then(() => {
      if (!slider.current || !window.jQuery || slider.current.classList.contains('slick-initialized')) return;
      const $slider = window.jQuery(slider.current);
      $slider.slick({ infinite: true, slidesToShow: 3, slidesToScroll: 1, speed: 500, autoplay: true, autoplaySpeed: 2000, centerMode: true, centerPadding: '0', pauseOnHover: false, pauseOnFocus: false });
      $slider.on('afterChange', (_, __, index) => setCurrent(index));
    });
  }, []);

  return (
    <section className="ai-powered-section">
      <div className="container">
        <div className="row col-md-12"></div>
        <div ref={slider} className="slider row col-md-12 mt-1 mb-1">
          {SLIDES.map(({ image, alt }) => (
            <div key={image} className="item"><img src={`/Images/AI-feature/${image}.png`} alt={alt} title={alt} loading="lazy" /></div>
          ))}
        </div>
        <div className="col-md-12 text-center ai-powered-paragragh">
          <h4 className="text-center ai-titles" id="ai-title">{SLIDES[current ?? 0].title}</h4>
          <p className="text-center ai-descriptions" id="ai-description">
            {current === null
              ? <>Integrates with ITIL methodologies, supporting ongoing service<br />improvements through structured feedback loops.</>
              : SLIDES[current].text}
          </p>
        </div>
      </div>
    </section>
  );
}
