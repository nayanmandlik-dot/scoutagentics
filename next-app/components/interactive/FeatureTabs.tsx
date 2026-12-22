'use client';

import { useState } from 'react';

type Tab = { target: string; label: string; icon: string; alt?: string };

/** Landing page icon row: highlights the chosen feature and scrolls to its section. */
export default function FeatureTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  // Six tabs wrap on small screens; fewer share one row.
  const column = tabs.length === 6 ? 'col-lg-2 col-md-4 col-sm-6 col-6' : 'col';
  return tabs.map((tab, i) => (
    <div key={tab.target} className={`${column} d-flex justify-content-center`}>
      <div
        className={i === active ? 'feature-box active' : 'feature-box'}
        onClick={() => {
          setActive(i);
          document.getElementById(tab.target)?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <div className="feature-icon"><img src={tab.icon} alt={tab.alt ?? ''} className="img-fluid img-feature" /></div>
        <div className="feature-text">{tab.label}</div>
      </div>
    </div>
  ));
}
