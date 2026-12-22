import type { Metadata } from 'next';
// Local preview of one homepage section on its own: http://localhost:3000/dev-alias/why-scout
// First redesign (not used on the site). scripts/postbuild.mjs removes /dev-alias from the published site.
import '../../../../components/ds/scout.css';
import '../../../../components/home/home.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import WhyScoutGate from './WhyScoutGate';

export const metadata: Metadata = { title: 'Preview: Why Scout section', robots: 'noindex, nofollow' };

export default function Page() {
  return (
    <>
      <div className="sc"><main className="h-page"><WhyScoutGate /></main></div>
      <RevealOnScroll />
    </>
  );
}
