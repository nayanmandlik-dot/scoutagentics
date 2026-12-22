/**
 * Booking popup. Landing pages under /lu/ use the Calendly widget, every other page opens Zoho Bookings.
 */
import './booking.css';

declare global {
  interface Window { Calendly?: { initPopupWidget: (options: { url: string }) => void } }
}

const ZOHO_URL = 'https://scoutagentics.zohobookings.com/5014104000000046008/#/5014104000000046008?Source=website';
// Zoho refuses to be framed on the normal booking URL, so the popup uses /portal-embed. Keep the booking ID the same in both.
const ZOHO_EMBED_URL = 'https://scoutagentics.zohobookings.com/portal-embed#/5014104000000046008?Source=website';
const CALENDLY_URL = 'https://calendly.com/chawes-anisolutions/scout-discovery-call?utm_source=website&utm_medium=website&utm_campaign=scout_discovery';
const CALENDLY_WIDGET = 'https://assets.calendly.com/assets/external/widget';

const openTab = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

let calendly: Promise<void> | null = null;

/** Loads Calendly on the first click only, so it costs nothing on page load. */
function loadCalendly() {
  if (window.Calendly) return Promise.resolve();
  calendly ??= new Promise<void>((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = `${CALENDLY_WIDGET}.css`;
    const script = document.createElement('script');
    script.src = `${CALENDLY_WIDGET}.js`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => { calendly = null; reject(new Error('Calendly failed to load')); };
    document.head.append(css, script);
  });
  return calendly;
}

/**
 * Zoho needs 1280px to keep its three columns. In a smaller popup, zoom the frame out:
 * unlike transform, zoom keeps the text sharp.
 */
function fitFrame(body: HTMLElement, frame: HTMLIFrameElement) {
  const { clientWidth: width, clientHeight: height } = body;
  if (!width || !height) return;
  const scale = window.innerWidth <= 600 ? 1 : Math.min(1, width / 1280, height / 640);
  const fits = scale === 1;
  frame.style.width = fits ? '100%' : `${Math.max(1280, Math.round(width / scale))}px`;
  frame.style.height = fits ? '100%' : `${Math.floor(height / scale)}px`;
  frame.style.setProperty('zoom', String(scale));
}

function openZoho() {
  if (document.querySelector('.zb-dialog')) return; // Already open
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') { openTab(ZOHO_URL); return; }

  dialog.className = 'zb-dialog';
  dialog.setAttribute('aria-label', 'Book a demo');
  dialog.innerHTML = `
    <div class="zb-bar">
      <a class="zb-tab" href="${ZOHO_URL}" target="_blank" rel="noopener noreferrer">Open in new tab</a>
      <button type="button" class="zb-close" aria-label="Close booking popup">&times;</button>
    </div>
    <div class="zb-body">
      <div class="zb-loading">Loading calendar&hellip;</div>
      <iframe class="zb-frame" title="Book a demo"></iframe>
    </div>`;
  const body = dialog.querySelector<HTMLElement>('.zb-body')!;
  const frame = dialog.querySelector<HTMLIFrameElement>('.zb-frame')!;

  const fit = () => fitFrame(body, frame);
  const observer = new ResizeObserver(fit);
  observer.observe(body);
  window.addEventListener('resize', fit);

  const root = document.documentElement;
  const previousOverflow = root.style.overflow;

  dialog.querySelector('.zb-close')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); }); // Dark backdrop
  // Don't let Escape also close a menu behind the popup.
  dialog.addEventListener('keydown', (e) => { if (e.key === 'Escape') e.stopPropagation(); });
  dialog.addEventListener('close', () => {
    observer.disconnect();
    window.removeEventListener('resize', fit);
    root.style.overflow = previousOverflow;
    dialog.remove(); // The next open starts with a fresh calendar
  });

  document.body.appendChild(dialog);
  root.style.overflow = 'hidden';
  dialog.showModal();
  fit();
  frame.src = ZOHO_EMBED_URL;
}

export function openBooking() {
  if (!window.location.pathname.includes('/lu/')) { openZoho(); return; }
  loadCalendly()
    .then(() => window.Calendly?.initPopupWidget({ url: CALENDLY_URL }))
    .catch(() => openTab(CALENDLY_URL)); // Widget blocked or offline
}
