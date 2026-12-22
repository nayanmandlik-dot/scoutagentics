import '../ds/scout.css';
import './blog.css';
import LegacyRuntime from '../runtime/LegacyRuntime';
import SiteFooter from '../site/SiteFooter';
import DemoButton from '../ds/DemoButton';
import Icon from '../ds/Icon';
import { BackToTop, RevealOnScroll } from '../ds/Motion';
import SiteHeader from '../ds/SiteHeader';

// Google Tag Manager and the booking popup shared with the rest of the site.
const scripts = [{ src: '/legacy/53712c41c5.js' }, { src: '/JS/offcanvas.js' }];

/** Header, footer and page furniture around every blog page. */
export default function BlogShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      <div className="sc">
        <SiteHeader />
        <main className="b-main">{children}</main>
        <BackToTop><Icon name="up" /></BackToTop>
        <div className="sc-mobile-cta"><DemoButton>Book a Demo</DemoButton></div>
      </div>
      <SiteFooter />
      <RevealOnScroll />
      <LegacyRuntime scripts={scripts} />
    </>
  );
}
