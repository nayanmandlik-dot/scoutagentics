// Bring posts from WordPress (REST API) into content/blog. Needs WordPress only while it runs.
//   npm run blog:import                 adds posts that are not in content/blog yet
//   npm run blog:import -- <slug> ...   re-imports those posts
import fs from 'node:fs';
import path from 'node:path';

const WP = process.env.WP_URL ?? 'https://www.scoutagentics.com/blog';
const SITE = 'https://www.scoutagentics.com';
const CONTENT = process.env.BLOG_CONTENT_DIR ?? 'content/blog';
const wanted = process.argv.slice(2);

const read = (f) => JSON.parse(fs.readFileSync(path.join(CONTENT, f), 'utf8'));
const save = (f, data) => fs.writeFileSync(path.join(CONTENT, f), `${JSON.stringify(data, null, 1)}\n`);
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…' };
const text = (html) => html.replace(/<[^>]+>/g, '')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&(\w+);/g, (m, n) => entities[n] ?? m).trim();

async function api(route) {
  const res = await fetch(`${WP}/wp-json/wp/v2/${route}`);
  if (!res.ok) throw new Error(`${res.status} from ${route}`);
  return { data: await res.json(), pages: Number(res.headers.get('x-wp-totalpages') ?? 1) };
}

/** Copy an uploaded file into public/ under the same URL path, and return that path. */
async function media(url) {
  const { pathname } = new URL(url);
  const local = pathname.startsWith('/blog/') ? pathname : `/blog${pathname}`;
  const file = path.join('public', decodeURIComponent(local));
  if (!path.resolve(file).startsWith(path.resolve('public') + path.sep)) throw new Error(`unsafe media path: ${url}`);
  if (!fs.existsSync(file)) {
    const res = await fetch(url);
    if (!res.ok) { console.warn(`  missing media (${res.status}): ${url}`); return local; }
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return local;
}

const UPLOAD = /https?:\/\/(?:www\.|blog\.)?scoutagentics\.com(?:\/blog)?\/wp-content\/uploads\/[^\s"'<>),]+/g;

const taxonomy = read('taxonomy.json');
const existing = new Set(fs.readdirSync(path.join(CONTENT, 'posts')).map((f) => f.replace(/\.json$/, '')));

const posts = [];
for (let page = 1, pages = 1; page <= pages; page++) {
  const result = await api(`posts?_embed&per_page=50&page=${page}`);
  pages = result.pages;
  posts.push(...result.data);
}
const todo = posts.filter((p) => (wanted.length ? wanted.includes(p.slug) : !existing.has(p.slug)));

for (const wp of todo) {
  if (!/^[a-z0-9%_-]+$/i.test(wp.slug)) { console.warn(`skipped unusual slug: ${wp.slug}`); continue; }
  const embedded = wp._embedded ?? {};
  const terms = (embedded['wp:term'] ?? []).flat();
  const pick = (type) => terms.filter((t) => t.taxonomy === type);
  for (const t of pick('category')) taxonomy.categories[t.slug] ??= { id: t.id, name: text(t.name) };
  for (const t of pick('post_tag')) taxonomy.tags[t.slug] ??= { id: t.id, name: text(t.name) };

  const author = embedded.author?.[0];
  if (author) {
    taxonomy.authors[author.slug] ??= {
      name: author.name,
      avatar: { src: author.avatar_urls?.['96'] ?? '', alt: `Photo of ${author.name}`, class: 'avatar avatar-180 photo', width: '180', height: '180' },
      bioHtml: author.description ?? '',
      socialHtml: '',
    };
  }

  let contentHtml = wp.content.rendered;
  for (const url of new Set(contentHtml.match(UPLOAD) ?? [])) contentHtml = contentHtml.replaceAll(url, await media(url));

  const image = embedded['wp:featuredmedia']?.[0];
  const sizes = image?.media_details?.sizes ?? {};
  const thumb = sizes['jannah-image-large']?.source_url ?? image?.source_url;
  const hero = sizes['jannah-image-post']?.source_url ?? image?.source_url;
  const title = text(wp.title.rendered);
  const excerpt = text(wp.excerpt.rendered);
  const description = excerpt.slice(0, 160);
  const url = `${SITE}/blog/${wp.slug}/`;
  const primary = pick('category')[0]?.slug ?? '';
  const img = thumb ? { src: await media(thumb), alt: image.alt_text ?? title, width: '390', height: '220', class: 'attachment-jannah-image-large size-jannah-image-large wp-post-image' } : { src: '', alt: '' };
  const previous = existing.has(wp.slug) ? read(`posts/${wp.slug}.json`) : null;

  save(`posts/${wp.slug}.json`, {
    slug: wp.slug,
    id: wp.id,
    title,
    date: wp.date,
    dateText: new Date(`${wp.date}Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
    modified: wp.modified,
    author: author?.slug ?? '',
    categories: pick('category').map((t) => t.slug),
    tags: pick('post_tag').map((t) => t.slug),
    primaryCategory: primary,
    views: previous?.views ?? '',
    viewsClass: previous?.viewsClass ?? '',
    readingTime: `${Math.max(1, Math.round(text(contentHtml).split(/\s+/).length / 220))} minutes read`,
    bodyClass: previous?.bodyClass ?? `wp-singular post-template-default single single-post postid-${wp.id} single-format-standard wp-theme-jannah wrapper-has-shadow block-head-9 magazine2 is-thumb-overlay-disabled is-desktop is-header-layout-1 sidebar-right has-sidebar post-layout-1 narrow-title-narrow-media is-standard-format has-mobile-share`,
    // SEO edited by hand (or captured from WordPress) is kept on re-import.
    seo: previous?.seo ?? {
      title,
      meta: [
        { name: 'description', content: description },
        { name: 'robots', content: 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large' },
        { property: 'og:type', content: 'article' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        ...(hero ? [{ property: 'og:image', content: `${SITE}${await media(hero)}` }] : []),
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [{ rel: 'canonical', href: url }],
      jsonLd: [],
    },
    schema: previous?.schema ?? '',
    subtitle: previous?.subtitle ?? '',
    featuredHtml: hero ? `<div class="featured-area"><div class="featured-area-inner"><figure class="single-featured-image"><img width="780" height="470" src="${await media(hero)}" class="attachment-jannah-image-post size-jannah-image-post wp-post-image" alt="${(image.alt_text ?? title).replace(/"/g, '&quot;')}"></figure></div></div>` : '',
    share: previous?.share ?? { sticky: true, mobile: true },
    contentHtml,
    bottomHtml: previous?.bottomHtml ?? '',
    tocHtml: previous?.tocHtml ?? '',
    related: previous?.related ?? [],
    relatedClass: previous?.relatedClass ?? 'container-wrapper',
    checkAlsoHtml: previous?.checkAlsoHtml ?? '',
    card: previous?.card ?? {
      className: `post-item  post-${wp.id} post type-post status-publish format-standard has-post-thumbnail category-${primary} tie-standard`,
      ariaLabel: title,
      img,
      excerpt,
      listExcerpt: excerpt,
    },
  });
  console.log(`imported ${wp.slug}`);
}
save('taxonomy.json', taxonomy);
console.log(`${todo.length} post(s) imported, ${posts.length} in WordPress`);
