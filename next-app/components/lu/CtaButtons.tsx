'use client';

import type { ButtonHTMLAttributes } from 'react';
import { openBooking } from '../ds/booking';
import { prefersReducedMotion, track } from './track';

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'> & {
  /** Click event pushed to the data layer, e.g. mc_cta_click. */
  event: string;
  /** Where the button sits (header, hero, sticky…), sent as cta_location. */
  where: string;
  /** The original's data attribute, kept for GTM click triggers, e.g. data-mc-calendly. */
  attr: `data-${string}`;
};

/** Opens the booking popup (Calendly on /lu/ pages), like the original's openGCalPopup buttons. */
export function BookButton({ event, where, attr, ...rest }: Props) {
  return (
    <button
      type="button"
      {...rest}
      {...{ [attr]: where }}
      onClick={() => {
        track(event, { cta_location: where });
        openBooking();
      }}
    />
  );
}

/**
 * Scrolls to the lead form under the fixed header and focuses its first field, once the scroll has
 * settled. HubSpot usually draws the form in a frame, in which case there is no field to focus.
 */
function goToForm(cardId: string, headerSelector: string) {
  const card = document.getElementById(cardId);
  if (!card) return;
  const still = prefersReducedMotion();
  const header = document.querySelector<HTMLElement>(headerSelector);
  const top = card.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 0) - 24;
  window.scrollTo({ top, behavior: still ? 'auto' : 'smooth' });
  const field = card.querySelector<HTMLInputElement>('input:not([type="hidden"])');
  window.setTimeout(() => field?.focus({ preventScroll: true }), still ? 0 : 550);
}

/** Takes the visitor to the lead form on the page. */
export function FormButton({ event, where, attr, card, header, ...rest }: Props & { card: string; header: string }) {
  return (
    <button
      type="button"
      {...rest}
      {...{ [attr]: where }}
      onClick={() => {
        track(event, { cta_location: where });
        goToForm(card, header);
      }}
    />
  );
}
