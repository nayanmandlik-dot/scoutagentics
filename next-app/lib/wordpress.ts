// Live blog content from the WordPress REST API.
//
// Every request is cached by Next.js for REVALIDATE seconds and tagged WP_TAG. A WordPress plugin calls
// /api/revalidate when a post, term or author changes, which expires the tag, so the next visit gets
// fresh data. The time limit is the fallback if that call is ever missed.
//
// Errors: a missing item (404, or a page number past the end) returns null. Anything else throws, so
// Next.js keeps serving the last good page instead of replacing it with an empty or "not found" one.

export const WP_API = (process.env.WP_API_BASE ?? 'https://www.scoutagentics.com/blog/wp-json/wp/v2').replace(/\/+$/, '');
/** The REST API root (…/wp-json), for routes outside wp/v2. */
export const WP_ROOT = WP_API.replace(/\/wp\/v2$/, '');
export const SITE = 'https://www.scoutagentics.com';
export const REVALIDATE = 300;
export const WP_TAG = 'wordpress';

/** Posts per page on the blog home and the category, tag and author lists. */
export const PAGE_SIZE = 3;

export type ArchiveKind = 'category' | 'tag' | 'author';

export type WpImage = { src: string; alt: string; width?: number; height?: number; srcset?: string };
export type WpTerm = { id: number; name: string; slug: string; description: string; count: number };
export type WpAuthor = { id: number; name: string; slug: string; description: string; avatar?: string };
export type WpPost = {
  id: number; slug: string; title: string; excerpt: string; content: string;
  /** Site-local dates as WordPress gives them, and the same moments in UTC (ISO, with Z). */
  date: string; modified: string; published: string; updated: string; dateText: string; minutes: number;
  author?: WpAuthor; categories: WpTerm[]; tags: WpTerm[];
  image?: WpImage; hideImage: boolean;
  /** Times the post has been read, from the theme's counter; missing until the WordPress plugin exposes it. */
  views?: number;
};

/* ------------------------------------------------------------------ fetching */

type Query = Record<string, string | number | undefined>;
type Page<T> = { data: T; total: number; pages: number };

async function wp<T>(endpoint: string, query: Query = {}): Promise<Page<T> | null> {
  const url = new URL(`${WP_API}/${endpoint}`);
  for (const [key, value] of Object.entries(query)) if (value !== undefined) url.searchParams.set(key, String(value));
  const res = await fetch(url, {
    headers: { Accept: 'application/json', 'User-Agent': 'scout-site' },
    next: { revalidate: REVALIDATE, tags: [WP_TAG] },
  });
  // 400 is what WordPress returns for a page number past the last page.
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error(`WordPress ${res.status} for ${url.pathname}${url.search}`);
  return {
    data: (await res.json()) as T,
    total: Number(res.headers.get('x-wp-total') ?? 0),
    pages: Number(res.headers.get('x-wp-totalpages') ?? 0),
  };
}

/* ------------------------------------------------------------------ text helpers */

const NAMED: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', copy: '©', reg: '®', trade: '™', bull: '•', middot: '·',
};

/** Decodes the HTML entities WordPress puts in titles and excerpts. */
export function decode(text: string) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] === '#') {
      const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : whole;
    }
    return NAMED[code.toLowerCase()] ?? whole;
  });
}

/** Plain text from an HTML fragment. */
export const plain = (html: string) => decode(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

/** Shortens text to about `max` characters, at a word boundary. */
export function clip(text: string, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max * 0.6)).replace(/[\s,.;:–—-]+$/, '')}…`;
}

const DATE = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
/** WordPress dates are site-local without a zone; reading them as UTC keeps the calendar day. */
const dateText = (date: string) => DATE.format(new Date(`${date}Z`));

/* ------------------------------------------------------------------ mapping */

type RawTerm = { id: number; name: string; slug: string; description?: string; count?: number; taxonomy?: string };
type RawAuthor = { id: number; name: string; slug: string; description?: string; avatar_urls?: Record<string, string> };
type RawMedia = { source_url?: string; alt_text?: string; media_details?: { width?: number; height?: number; sizes?: Record<string, { source_url: string; width: number; height: number }> } };
type RawPost = {
  id: number; slug: string; date: string; modified: string; date_gmt: string; modified_gmt: string;
  title: { rendered: string }; excerpt: { rendered: string }; content: { rendered: string };
  meta?: { cybocfi_hide_featured_image?: string };
  views?: number;
  _embedded?: { author?: RawAuthor[]; 'wp:featuredmedia'?: RawMedia[]; 'wp:term'?: RawTerm[][] };
};

const term = (t: RawTerm): WpTerm => ({ id: t.id, name: decode(t.name), slug: t.slug, description: plain(t.description ?? ''), count: t.count ?? 0 });

const author = (a: RawAuthor): WpAuthor => ({
  id: a.id, name: decode(a.name), slug: a.slug, description: plain(a.description ?? ''),
  avatar: a.avatar_urls?.['96'] ?? Object.values(a.avatar_urls ?? {}).pop(),
});

function image(media: RawMedia | undefined, fallbackAlt: string): WpImage | undefined {
  if (!media?.source_url) return undefined;
  const details = media.media_details ?? {};
  const widths = new Map<number, string>();
  for (const size of Object.values(details.sizes ?? {})) if (size.width >= 300) widths.set(size.width, size.source_url);
  if (details.width) widths.set(details.width, media.source_url);
  const srcset = [...widths].sort(([a], [b]) => a - b).map(([w, src]) => `${src} ${w}w`).join(', ');
  return { src: media.source_url, alt: media.alt_text || fallbackAlt, width: details.width, height: details.height, srcset: srcset || undefined };
}

/**
 * The card text. WordPress builds excerpts from the start of the post, so most begin with the words of
 * the first heading ("Introduction ..."); for those, use the first real paragraph instead. Excerpts that
 * do not start with a heading (written by hand, or posts that open with text) are kept as they are.
 */
function summary(raw: RawPost) {
  const excerpt = plain(raw.excerpt.rendered).replace(/\s*(\[…\]|…)\s*$/, '…');
  const body = raw.content.rendered.replace(/<div id="ez-toc-container"[\s\S]*?<\/nav>\s*<\/div>/, '');
  const heads = [...body.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/g)].map(([, inner]) => plain(inner)).filter(Boolean);
  if (!heads.some((h) => excerpt.startsWith(h))) return excerpt;
  for (const [, inner] of body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)) {
    const text = plain(inner);
    if (text.length >= 80) return text;
  }
  return excerpt;
}

function post(raw: RawPost): WpPost {
  const embedded = raw._embedded ?? {};
  const terms = (embedded['wp:term'] ?? []).flat();
  const title = plain(raw.title.rendered);
  const words = plain(raw.content.rendered).split(' ').length;
  const writer = embedded.author?.[0];
  return {
    id: raw.id, slug: raw.slug, title,
    excerpt: summary(raw),
    content: raw.content.rendered,
    date: raw.date, modified: raw.modified, published: `${raw.date_gmt}Z`, updated: `${raw.modified_gmt}Z`,
    dateText: dateText(raw.date),
    minutes: Math.max(1, Math.round(words / 220)),
    // The REST API hides author details when it is not allowed to list users; skip them then.
    author: writer && 'slug' in writer ? author(writer) : undefined,
    categories: terms.filter((t) => t.taxonomy === 'category').map(term),
    tags: terms.filter((t) => t.taxonomy === 'post_tag').map(term),
    image: image(embedded['wp:featuredmedia']?.[0], title),
    hideImage: raw.meta?.cybocfi_hide_featured_image === 'yes',
    views: typeof raw.views === 'number' ? raw.views : undefined,
  };
}

/* ------------------------------------------------------------------ queries */

export type PostList = { posts: WpPost[]; total: number };

/** Posts, newest first. `offset` and `count` place the page; `filter` narrows to a category, tag or author. */
export async function listPosts(offset: number, count: number, filter: Query = {}): Promise<PostList | null> {
  const res = await wp<RawPost[]>('posts', { _embed: 1, per_page: count, offset: offset || undefined, ...filter });
  return res && { posts: res.data.map(post), total: res.total };
}

export async function getPost(slug: string) {
  const res = await wp<RawPost[]>('posts', { slug, _embed: 1 });
  const raw = res?.data[0];
  return raw ? post(raw) : null;
}

/** Up to `count` other posts in the same category, then the newest posts if that is not enough. */
export async function relatedPosts(current: WpPost, count = 4) {
  const category = current.categories[0]?.id;
  const same = category ? await wp<RawPost[]>('posts', { _embed: 1, per_page: count, categories: category, exclude: current.id }) : null;
  const found = (same?.data ?? []).map(post);
  if (found.length < count) {
    const latest = await wp<RawPost[]>('posts', { _embed: 1, per_page: count + 1, exclude: current.id });
    for (const p of (latest?.data ?? []).map(post)) if (found.length < count && !found.some((f) => f.id === p.id)) found.push(p);
  }
  return found;
}

/** Categories that have posts, by name. */
export async function categories() {
  const res = await wp<RawTerm[]>('categories', { per_page: 100, hide_empty: 'true', _fields: 'id,name,slug,description,count' });
  return (res?.data ?? []).map(term).sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
}

export async function findTerm(kind: 'category' | 'tag', slug: string) {
  const res = await wp<RawTerm[]>(kind === 'category' ? 'categories' : 'tags', { slug, _fields: 'id,name,slug,description,count' });
  return res?.data[0] ? term(res.data[0]) : null;
}

export async function findAuthor(slug: string) {
  const res = await wp<RawAuthor[]>('users', { slug, _fields: 'id,name,slug,description,avatar_urls' });
  return res?.data[0] ? author(res.data[0]) : null;
}

/** Every published post's slug and last change, for the sitemap and for prebuilding pages. */
export async function allSlugs() {
  const out: { slug: string; modified: string }[] = [];
  for (let page = 1; ; page++) {
    const res = await wp<{ slug: string; modified_gmt: string }[]>('posts', { per_page: 100, page, _fields: 'slug,modified_gmt' });
    if (!res) break;
    out.push(...res.data.map((p) => ({ slug: p.slug, modified: p.modified_gmt })));
    if (page >= res.pages) break;
  }
  return out;
}

/** Every post's title and address, newest first, for the site map page. */
export async function allPostLinks() {
  const out: { title: string; href: string }[] = [];
  for (let page = 1; ; page++) {
    const res = await wp<{ slug: string; title: { rendered: string } }[]>('posts', { per_page: 100, page, _fields: 'slug,title' });
    if (!res) break;
    out.push(...res.data.map((p) => ({ title: plain(p.title.rendered), href: postUrl(p.slug) })));
    if (page >= res.pages) break;
  }
  return out;
}

/* ------------------------------------------------------------------ SEO from Rank Math */

export type HeadTags = { title?: string; description?: string };

/**
 * The title and description Rank Math would print for a URL. Needs "Headless CMS Support" switched on in
 * Rank Math (General Settings > Others); until then this returns {} and pages fall back to the excerpt.
 */
export async function rankMathHead(url: string): Promise<HeadTags> {
  try {
    const api = `${WP_ROOT}/rankmath/v1/getHead`;
    const res = await fetch(`${api}?url=${encodeURIComponent(url)}`, { next: { revalidate: REVALIDATE, tags: [WP_TAG] } });
    if (!res.ok) return {};
    const { head } = (await res.json()) as { head?: string };
    if (!head) return {};
    const title = head.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const description = head.match(/<meta name="description" content="([^"]*)"/)?.[1];
    return { title: title && decode(title), description: description && decode(description) };
  } catch {
    return {};
  }
}

/* ------------------------------------------------------------------ URLs */

export const postUrl = (slug: string) => `/blog/${slug}/`;
export const termUrl = (kind: ArchiveKind, slug: string) => `/blog/${kind}/${slug}/`;
export const pageUrl = (root: string, page: number) => (page === 1 ? root : `${root}page/${page}/`);
