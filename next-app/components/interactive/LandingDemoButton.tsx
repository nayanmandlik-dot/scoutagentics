'use client';

import { useState } from 'react';
import { BookDemoLink } from '../ds/BookDemo';

const HOVER = { backgroundColor: '#0A586F', boxShadow: '0px 4px 20px #0C69833D' };
const REST = { backgroundColor: '#0C6983', boxShadow: 'none' };

/** "Book Scout Demo" button in the landing page banners. */
export default function LandingDemoButton() {
  // Until the pointer passes over it, the colour also has to win over the stylesheet.
  const [style, setStyle] = useState<{ backgroundColor: string; boxShadow?: string }>({ backgroundColor: '#0C6983 !important' });
  return (
    <button type="button" className="btn book-a-demo-1" title="Schedule a Demo" style={style} onMouseEnter={() => setStyle(HOVER)} onMouseLeave={() => setStyle(REST)}>
      <BookDemoLink style={{ textDecoration: 'none', color: 'white' }}>
        <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" /> &nbsp;Book Scout Demo
      </BookDemoLink>
    </button>
  );
}
