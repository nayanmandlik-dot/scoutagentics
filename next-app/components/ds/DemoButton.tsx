'use client';

import type { ReactNode } from 'react';
import { openBooking } from './booking';

export default function DemoButton({ className = 'sc-btn sc-btn-primary', children }: { className?: string; children: ReactNode }) {
  return <button type="button" className={className} title="Book a 30-min Call" onClick={openBooking}>{children}</button>;
}
