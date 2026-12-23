import type { Metadata } from 'next';
// Local review pages: http://localhost:3000/dev-alias/healthcare-start-versions (all three) and /1 to /3 (one each).
// Nothing on the real site imports this folder, and scripts/postbuild.mjs removes /dev-alias from the published site.
import '../../../../components/ds/scout.css';
import Shell from './Shell';

export const metadata: Metadata = { title: 'Preview: 3 versions of the healthcare "Start with the workflow" section', robots: 'noindex, nofollow' };

export default function Page() {
  return <Shell />;
}
