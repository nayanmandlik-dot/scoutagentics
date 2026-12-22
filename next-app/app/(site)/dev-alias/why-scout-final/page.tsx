import type { Metadata } from 'next';
// Local review page: http://localhost:3000/dev-alias/why-scout-final
// The homepage with the proposed "Why Scout" section in place. The analytics scripts are left out here,
// and scripts/postbuild.mjs removes /dev-alias from the published site.
import '../../../../components/ds/scout.css';
import '../../../../components/home/home.css';
import Icon from '../../../../components/ds/Icon';
import { BackToTop, RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import { Challenge, Closing, Faq, Hero, Insights, MissionControl, Pillars, PromiseTheory, Proof } from '../../../../components/home/HomeSections';
import SiteFooter from '../../../../components/site/SiteFooter';
import WhyScoutFinal from './WhyScoutFinal';

export const metadata: Metadata = { title: 'Preview: homepage with the new Why Scout section', robots: 'noindex, nofollow' };

export default function Page() {
  return (
    <>
      <div className="sc">
        <SiteHeader />
        <main className="h-page">
          <Hero />
          <MissionControl />
          <WhyScoutFinal />
          <Challenge />
          <PromiseTheory />
          <Pillars />
          <Proof />
          <Insights />
          <Faq />
          <Closing />
        </main>
        <BackToTop><Icon name="up" /></BackToTop>
      </div>
      <SiteFooter />
      <RevealOnScroll />
    </>
  );
}
