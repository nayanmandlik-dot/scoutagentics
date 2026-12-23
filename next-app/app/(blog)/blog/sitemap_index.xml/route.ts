import { allSlugs, SITE } from '@/lib/wordpress';

export const revalidate = 300;

/** The blog's sitemap index: the post sitemap (live) and the page sitemap (a static file). */
export async function GET() {
  const latest = (await allSlugs()).reduce((max, p) => (p.modified > max ? p.modified : max), '');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
\t<sitemap>
\t\t<loc>${SITE}/blog/post-sitemap.xml</loc>${latest ? `
\t\t<lastmod>${latest}+00:00</lastmod>` : ''}
\t</sitemap>
\t<sitemap>
\t\t<loc>${SITE}/blog/page-sitemap.xml</loc>
\t</sitemap>
</sitemapindex>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
