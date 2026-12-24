import type { Metadata } from 'next';
// Local review pages: http://localhost:3000/design-previews/case-versions (all) and /1 to /4 (one each).
// Nothing on the real site imports this folder, and proxy.ts hides /design-previews on the live site.
import '../../../../components/ds/scout.css';
import Shell from './Shell';

export const metadata: Metadata = { title: 'Preview: 4 versions of the case study section', robots: 'noindex, nofollow' };

export default function Page() {
  return <Shell />;
}
