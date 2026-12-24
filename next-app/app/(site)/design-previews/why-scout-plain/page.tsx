import type { Metadata } from 'next';
// Local review page: http://localhost:3000/design-previews/why-scout-plain
// Nothing on the real site imports this folder, and proxy.ts hides these previews on the live site.
import '../../../../components/ds/scout.css';
import WhyPlain from './WhyPlain';

export const metadata: Metadata = { title: 'Preview: plain Why Scout section', robots: 'noindex, nofollow' };

export default function Page() {
  return <main className="sc"><WhyPlain /></main>;
}
