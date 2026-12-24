import type { Metadata } from 'next';
// Local review pages: http://localhost:3000/design-previews/hook-versions (all six) and /1 to /6 (one each).
// Nothing on the real site imports this folder, and proxy.ts hides /design-previews on the live site.
import '../../../../components/ds/scout.css';
import Shell from './Shell';

export const metadata: Metadata = { title: 'Preview: 6 versions of "Take Control of Your AI"', robots: 'noindex, nofollow' };

export default function Page() {
  return <Shell />;
}
