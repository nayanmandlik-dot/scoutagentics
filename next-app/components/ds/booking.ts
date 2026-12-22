declare global {
  interface Window { openGCalPopup?: () => boolean }
}

const BOOKING_URL = 'https://scoutagentics.zohobookings.com/5014104000000046008/#/5014104000000046008?Source=website';

/** Opens the site's existing booking popup (public/JS/offcanvas.js), or the booking page if it has not loaded. */
export function openBooking() {
  if (window.openGCalPopup) window.openGCalPopup();
  else window.open(BOOKING_URL, '_blank', 'noopener,noreferrer');
}
