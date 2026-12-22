'use client';

import { useEffect, useState } from 'react';

const SHOW_AFTER = 300;

/** Round "back to top" button. Hides near the top of the page unless `alwaysVisible`. */
export default function BackToTop({ alwaysVisible = false, startHidden = false }: { alwaysVisible?: boolean; startHidden?: boolean }) {
  const [visible, setVisible] = useState(!startHidden);

  useEffect(() => {
    if (alwaysVisible) return;
    const update = () => setVisible(window.scrollY > SHOW_AFTER);
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [alwaysVisible]);

  return (
    <div id="gotoTop" className={visible ? 'show' : undefined} style={startHidden ? undefined : { display: 'block' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <i className="fa-solid fa-arrow-up"></i>
    </div>
  );
}
