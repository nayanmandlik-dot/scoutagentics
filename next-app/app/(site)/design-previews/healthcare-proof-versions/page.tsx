import type { Metadata } from 'next';
// Local review pages: http://localhost:3000/design-previews/healthcare-proof-versions (all five) and /1 to /5 (one each).
// Nothing on the real site imports this folder, and proxy.ts hides these previews on the live site.
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import Shell from './Shell';

export const metadata: Metadata = { title: 'Preview: 5 versions of the healthcare "Proof that Scout delivers" section', robots: 'noindex, nofollow' };

export default function Page() {
  return <><Shell /><RevealOnScroll /></>;
}
