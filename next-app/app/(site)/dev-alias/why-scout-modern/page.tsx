import type { Metadata } from 'next';
// Local review page: http://localhost:3000/dev-alias/why-scout-modern
// Nothing on the real site imports this folder, and scripts/postbuild.mjs removes /dev-alias from the published site.
import '../../../../components/ds/scout.css';
import Preview from './Preview';

export const metadata: Metadata = { title: 'Wireframe: Why Scout section, modern direction', robots: 'noindex, nofollow' };

export default function Page() {
  return <Preview />;
}
