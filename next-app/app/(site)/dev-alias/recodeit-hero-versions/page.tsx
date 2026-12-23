import type { Metadata } from 'next';
// Local review pages: http://localhost:3000/dev-alias/recodeit-hero-versions (all five) and /1 to /5 (one each).
// Nothing on the real site imports this folder, and scripts/postbuild.mjs removes /dev-alias from the published site.
import '../../../../components/ds/scout.css';
import Shell from './Shell';

export const metadata: Metadata = { title: 'Preview: 5 versions of the RecodeIT first section', robots: 'noindex, nofollow' };

export default function Page() {
  return <Shell />;
}
