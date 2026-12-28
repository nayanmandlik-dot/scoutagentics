/** Third-party scripts, listed in load order. The files in /scripts hold each vendor's own start-up snippet. */

const GTAG = ['https://www.googletagmanager.com/gtag/js?id=G-H7C27QBC71', '/scripts/gtag.js'];
const GTM = '/scripts/gtm.js';
const HOTJAR = '/scripts/hotjar.js';
const LINKEDIN = ['/scripts/linkedin-id.js', '/scripts/linkedin.js'];
const BOOTSTRAP = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js'; // includes Popper
const SLICK = [
  'https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.4/jquery.min.js',
  'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js',
];

export const SCRIPTS = {
  /** Most pages. */
  standard: [...GTAG, GTM, BOOTSTRAP],
  /** Pages that also record visits with Hotjar. */
  hotjar: [...GTAG, HOTJAR, GTM, BOOTSTRAP],
  /** Home page: no Bootstrap components. */
  home: [...GTAG, HOTJAR, GTM],
  /** Campaign landing pages under /lu/. */
  landing: [HOTJAR, GTM, BOOTSTRAP],
  /** The Mission Control, Agent Studio and RecodeIT pages under /lu/: Google tag too, and no Bootstrap components. */
  campaign: [...GTAG, HOTJAR, GTM],
  /** Error pages. */
  error: [...GTAG, GTM, ...LINKEDIN, BOOTSTRAP],
  /** AI feature page, for its picture slider. */
  slider: [...GTAG, GTM, BOOTSTRAP, ...SLICK],
  blog: [GTM],
};
