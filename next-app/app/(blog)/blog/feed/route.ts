import { listPosts, postUrl, SITE } from '@/lib/wordpress';

export const revalidate = 300;

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS feed of the ten newest posts, from WordPress. */
export async function GET() {
  const posts = (await listPosts(0, 10))?.posts ?? [];
  const items = posts.map((p) => {
    const url = `${SITE}${postUrl(p.slug)}`;
    return `<item><title>${xml(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(p.published).toUTCString()}</pubDate>${p.author ? `<dc:creator>${xml(p.author.name)}</dc:creator>` : ''}${p.categories.map((c) => `<category>${xml(c.name)}</category>`).join('')}<description>${xml(p.excerpt)}</description></item>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel>
<title>Scout Blog</title><link>${SITE}/blog/</link><description>Insights on Agentic AI, AIOps and IT operations from Scout.</description><language>en-US</language>
<atom:link href="${SITE}/blog/feed/" rel="self" type="application/rss+xml" />
${items.join('\n')}
</channel></rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
