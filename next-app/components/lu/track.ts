/**
 * Conversion events for the /lu/ campaign pages, pushed to the GTM data layer only (no analytics IDs here).
 * Same events as the original pages: <prefix>_cta_click, <prefix>_form_start, <prefix>_demo_submit.
 */

declare global {
  interface Window { dataLayer?: Record<string, unknown>[] }
}

export function track(event: string, params?: Record<string, unknown>) {
  try {
    (window.dataLayer ??= []).push({ event, ...params });
  } catch {
    // Tracking must never break the page.
  }
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
