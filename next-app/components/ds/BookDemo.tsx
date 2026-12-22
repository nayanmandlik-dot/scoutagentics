'use client';

import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { openBooking } from './booking';

/** A link that opens the booking popup. */
export function BookDemoLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href="#" {...props} onClick={(e) => { e.preventDefault(); openBooking(); }} />;
}

/** A button that opens the booking popup. */
export function BookDemoButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} onClick={(e) => { e.preventDefault(); openBooking(); }} />;
}
