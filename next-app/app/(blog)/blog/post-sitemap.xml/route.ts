import { allSlugs, postUrl, SITE } from '@/lib/wordpress';

// Rebuilt with the blog: every 300 seconds, or at once when WordPress calls /api/revalidate.
export const revalidate = 300;

/** Every published post, from WordPress, so new posts are listed without a deploy. */
export async function GET() {
  const posts = await allSlugs();
  const urls = posts.map((p) => `\t<url><loc>${SITE}${postUrl(p.slug)}</loc><lastmod>${p.modified}+00:00</lastmod></url>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
\t<url><loc>${SITE}/blog/</loc>${posts[0] ? `<lastmod>${posts[0].modified}+00:00</lastmod>` : ''}</url>
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
