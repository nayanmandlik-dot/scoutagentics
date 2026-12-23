import type { Metadata } from 'next';
// Local review page: http://localhost:3000/dev-alias/healthcare-blog-versions
// Nothing on the real site imports this folder, and scripts/postbuild.mjs removes /dev-alias from the published site.
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import BlogCards from './BlogCards';

export const metadata: Metadata = { title: 'Preview: "Latest insights on governed AI workforces"', robots: 'noindex, nofollow' };

export default function Page() {
  return <div className="sc"><main><BlogCards /></main><RevealOnScroll /></div>;
}
