// Blog content access. Everything comes from content/blog; no WordPress at build time.
import fs from 'node:fs';
import path from 'node:path';

export type Attrs = Record<string, string>;
export type Seo = { title: string; meta: Attrs[]; link: Attrs[]; jsonLd: string[] };

export type Post = {
  slug: string; id: number; title: string; date: string; dateText: string; modified: string;
  author: string; categories: string[]; tags: string[]; primaryCategory: string;
  views: string; viewsClass: string; readingTime: string; bodyClass: string; seo: Seo; schema: string;
  contentHtml: string; subtitle: string; featuredHtml: string; share: { sticky: boolean; mobile: boolean }; bottomHtml: string; tocHtml: string; related: string[]; relatedClass: string; relatedImages?: Attrs[]; checkAlsoHtml: string;
  card: { badge?: { id: number; name: string }; comments?: string; tagExcerpt?: string; views?: string; viewsClass?: string; className: string; ariaLabel: string; img: Attrs; excerpt: string; listExcerpt: string };
};

export type Term = { id: number; name: string };
export type Author = { name: string; avatar: Attrs; bioHtml: string; socialHtml: string };
export type Taxonomy = { categories: Record<string, Term>; tags: Record<string, Term>; authors: Record<string, Author> };
export type ArchiveKind = 'category' | 'tag' | 'author';

export type LayoutProps = {
  posts: Post[]; post?: Post; kind?: ArchiveKind; term?: string; page: number; pages: number;
};

/** Page sizes used by the WordPress theme. */
export const PER_PAGE = { home: 3, category: 10, tag: 10, author: 10 } as const;

const ROOT = path.join(process.cwd(), 'content/blog');
const read = <T,>(file: string): T => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')) as T;

let cache: Post[] | null = null;
export function allPosts(): Post[] {
  if (cache && process.env.NODE_ENV === 'production') return cache;
  cache = fs.readdirSync(path.join(ROOT, 'posts'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => read<Post>(`posts/${f}`))
    .sort((a, b) => b.date.localeCompare(a.date));
  return cache;
}

export const taxonomy = () => read<Taxonomy>('taxonomy.json');
export const archiveMeta = () => read<Record<string, { bodyClass: string; seo: Seo }>>('archives.json');

export const postUrl = (slug: string) => `/blog/${slug}/`;
export const termUrl = (kind: ArchiveKind, term: string) => `/blog/${kind}/${term}/`;
export const pageUrl = (root: string, page: number) => (page === 1 ? root : `${root}page/${page}/`);

export function postsFor(kind: ArchiveKind, term: string) {
  return allPosts().filter((p) =>
    kind === 'author' ? p.author === term : kind === 'category' ? p.categories.includes(term) : p.tags.includes(term));
}

export type Route =
  | { type: 'home'; key: string; page: number }
  | { type: 'post'; key: string; slug: string }
  | { type: ArchiveKind; key: string; term: string; page: number };

export function routes(): Route[] {
  const posts = allPosts();
  const list: Route[] = [];
  const paged = (total: number, size: number) => Array.from({ length: Math.max(1, Math.ceil(total / size)) }, (_, i) => i + 1);

  for (const page of paged(posts.length, PER_PAGE.home)) list.push({ type: 'home', key: page === 1 ? '' : `page/${page}`, page });
  for (const post of posts) list.push({ type: 'post', key: post.slug, slug: post.slug });

  const { categories, tags, authors } = taxonomy();
  for (const [kind, terms] of [['category', categories], ['tag', tags], ['author', authors]] as const) {
    for (const term of Object.keys(terms)) {
      const total = postsFor(kind, term).length;
      if (!total) continue;
      for (const page of paged(total, PER_PAGE[kind]))
        list.push({ type: kind, term, page, key: `${kind}/${term}${page === 1 ? '' : `/page/${page}`}` });
    }
  }
  return list;
}

export const resolveRoute = (segments: string[] = []) => routes().find((r) => r.key === segments.map(decodeURIComponent).join('/'));

const DEFAULT_BODY = 'wp-theme-jannah wrapper-has-shadow block-head-9 magazine2 is-thumb-overlay-disabled is-desktop is-header-layout-1';

/** Body classes and SEO tags: the captured originals, or sensible equivalents for new content. */
export function pageMeta(route: Route): { bodyClass: string; seo: Seo } {
  if (route.type === 'post') {
    const post = allPosts().find((p) => p.slug === route.slug)!;
    return { bodyClass: post.bodyClass, seo: post.seo };
  }
  const captured = archiveMeta();
  if (captured[route.key]) return captured[route.key];
  const first = captured[route.type === 'home' ? '' : `${route.type}/${route.term}`];
  if (first) return first;
  const name = route.type === 'home' ? 'Scout Blog'
    : route.type === 'author' ? taxonomy().authors[route.term].name
      : (route.type === 'category' ? taxonomy().categories : taxonomy().tags)[route.term].name;
  const url = `https://www.scoutagentics.com/blog/${route.key ? `${route.key}/` : ''}`;
  return {
    bodyClass: `archive ${route.type} ${DEFAULT_BODY} sidebar-right has-sidebar`,
    seo: { title: `${name} - Scout`, meta: [{ name: 'robots', content: 'follow, index' }], link: [{ rel: 'canonical', href: url }], jsonLd: [] },
  };
}
