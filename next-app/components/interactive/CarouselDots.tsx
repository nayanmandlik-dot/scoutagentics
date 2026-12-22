'use client';

import { Fragment, useEffect, useState } from 'react';

/** Dots under the customer stories: show the current slide and jump to another. */
export default function CarouselDots({ carousel, count, initial }: { carousel: string; count: number; initial: number }) {
  const [active, setActive] = useState(initial);

  useEffect(() => {
    const el = document.getElementById(carousel);
    const update = (e: Event) => setActive((e as Event & { to: number }).to);
    el?.addEventListener('slid.bs.carousel', update);
    return () => el?.removeEventListener('slid.bs.carousel', update);
  }, [carousel]);

  const show = (index: number) => {
    const el = document.getElementById(carousel);
    if (el) window.bootstrap?.Carousel.getOrCreateInstance(el).to(index);
  };

  return (
    <div className="success-dots">
      {Array.from({ length: count }, (_, i) => (
        <Fragment key={i}>{i > 0 && ' '}<span className={i === active ? 'success-dot active' : 'success-dot'} onClick={() => show(i)}></span></Fragment>
      ))}
    </div>
  );
}
