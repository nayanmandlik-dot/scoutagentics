import type { Metadata } from 'next';
// Local review pages: http://localhost:3000/design-previews/promise-hero-versions (all five) and /1 to /5 (one each).
// Nothing on the real site imports this folder, and proxy.ts hides these previews on the live site.
import '../../../../components/ds/scout.css';
import Shell from './Shell';

export const metadata: Metadata = { title: 'Preview: 5 versions of "Exploring Promise Theory?"', robots: 'noindex, nofollow' };

export default function Page() {
  return <Shell />;
}
