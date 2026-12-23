'use client';

import './network-dots.css';
import { useEffect, useRef } from 'react';
import { networkDots } from './network-dots';

/** The moving dots of the hook banners. Put it first inside a box with position: relative and isolation: isolate. */
export default function NetworkDots() {
  const sheet = useRef<HTMLCanvasElement>(null);
  useEffect(() => (sheet.current ? networkDots(sheet.current) : undefined), []);
  return <canvas ref={sheet} className="net-dots" aria-hidden="true" />;
}
