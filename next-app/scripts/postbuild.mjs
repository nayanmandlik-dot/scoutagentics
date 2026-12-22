// Turn the exported files into the live site's exact URL layout, ready for S3.
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'out';
const ORIGIN = 'https://www.scoutagentics.com';
const files = (dir) => fs.readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const move = (from, to) => {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.renameSync(from, to);
};

// React Server Component payloads are only used by client-side navigation, which this site does not use.
for (const f of files(OUT)) {
  const name = path.basename(f);
  if (name.startsWith('__next') || (name.endsWith('.txt') && !/^(robots|llms|llm-full)\.txt$/.test(name))) fs.rmSync(f);
}
fs.rmSync(path.join(OUT, 'dev-alias'), { recursive: true, force: true });
fs.rmSync(path.join(OUT, 'dev-alias.html'), { force: true });
const prune = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) prune(path.join(dir, e.name));
  if (dir !== OUT && !fs.readdirSync(dir).length) fs.rmdirSync(dir);
};
prune(OUT);
for (const f of files(OUT).filter((f) => f.endsWith('.html.html'))) move(f, f.slice(0, -'.html'.length));
if (fs.existsSync(`${OUT}/not-found-page.html`)) fs.renameSync(`${OUT}/not-found-page.html`, `${OUT}/404.html`);



// Blog pages live at /blog/<path>/ -> blog/<path>/index.html
const blog = path.join(OUT, 'blog');
for (const f of files(blog).filter((f) => f.endsWith('.html') && !f.startsWith(path.join(blog, 'wp-content')))) {
  if (path.basename(f) !== 'index.html') move(f, path.join(f.slice(0, -'.html'.length), 'index.html'));
}
move(`${OUT}/blog.html`, `${blog}/index.html`);

// Blog sitemap and feed, generated from the content files so new posts appear in them.
const posts = fs.readdirSync('content/blog/posts').map((f) => JSON.parse(fs.readFileSync(`content/blog/posts/${f}`, 'utf8')))
  .sort((a, b) => b.date.localeCompare(a.date));
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const url = (p) => `${ORIGIN}/blog/${p.slug}/`;
fs.writeFileSync(`${blog}/post-sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
\t<url><loc>${ORIGIN}/blog/</loc></url>
${posts.map((p) => `\t<url><loc>${url(p)}</loc><lastmod>${p.modified}+00:00</lastmod></url>`).join('\n')}
</urlset>
`);
fs.mkdirSync(`${blog}/feed`, { recursive: true });
fs.writeFileSync(`${blog}/feed/index.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Scout</title><link>${ORIGIN}/blog/</link><description>Scout Blog</description>
${posts.slice(0, 10).map((p) => `<item><title>${xml(p.title)}</title><link>${url(p)}</link><guid isPermaLink="true">${url(p)}</guid><pubDate>${new Date(`${p.date}Z`).toUTCString()}</pubDate><description>${xml(p.card.excerpt)}</description></item>`).join('\n')}
</channel></rss>
`);
console.log(`postbuild: ${files(OUT).filter((f) => f.endsWith('.html')).length} html files`);
