import type { Metadata } from 'next';
// Local review pages: http://localhost:3000/dev-alias/atp-domains-versions (all four) and /1 to /4 (one each).
// Nothing on the real site imports this folder, and scripts/postbuild.mjs removes /dev-alias from the published site.
import '../../../../components/ds/scout.css';
import Shell from './Shell';

export const metadata: Metadata = { title: 'Preview: 4 versions of "Coordinated AI agents across every domain"', robots: 'noindex, nofollow' };

export default function Page() {
  return <Shell />;
}
