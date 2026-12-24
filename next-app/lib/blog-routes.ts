// Which blog page a URL asks for, and the posts on it. Shared by the page and its metadata.
import { cache } from 'react';
import {
  type ArchiveKind, findAuthor, findTerm, getPost, listPosts, PAGE_SIZE,
  type WpAuthor, type WpPost, type WpTerm,
} from './wordpress';

export type BlogRoute =
  | { type: 'home'; page: number }
  | { type: 'post'; slug: string }
  | { type: ArchiveKind; slug: string; page: number };

const KINDS = ['category', 'tag', 'author'] as const;

/** page/N, where N is 2 or more. Page 1 lives at the list's own URL. */
function pageNumber(rest: string[]) {
  if (rest.length === 0) return 1;
  if (rest.length !== 2 || rest[0] !== 'page' || !/^[1-9]\d*$/.test(rest[1])) return null;
  const n = Number(rest[1]);
  return n >= 2 ? n : null;
}

export function parseRoute(segments: string[] = []): BlogRoute | null {
  const parts = segments.map((s) => decodeURIComponent(s));
  if (parts.length === 0) return { type: 'home', page: 1 };
  const [first, second, ...rest] = parts;
  if (first === 'page') {
    const page = pageNumber(parts);
    return page ? { type: 'home', page } : null;
  }
  if ((KINDS as readonly string[]).includes(first)) {
    const page = second ? pageNumber(rest) : null;
    return page ? { type: first as ArchiveKind, slug: second, page } : null;
  }
  return parts.length === 1 ? { type: 'post', slug: first } : null;
}

export type ListPage = {
  kind?: ArchiveKind; term?: WpTerm; author?: WpAuthor;
  posts: WpPost[]; page: number; pages: number;
};

/** The posts for a list page, or null when the page, category, tag or author does not exist. */
export const loadList = cache(async (route: Exclude<BlogRoute, { type: 'post' }>): Promise<ListPage | null> => {
  const offset = (route.page - 1) * PAGE_SIZE;
  const pages = (total: number) => Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (route.type === 'home') {
    const list = await listPosts(offset, PAGE_SIZE);
    if (!list || (route.page > 1 && !list.posts.length)) return null;
    return { posts: list.posts, page: route.page, pages: pages(list.total) };
  }
  if (route.type === 'author') {
    const author = await findAuthor(route.slug);
    if (!author) return null;
    const list = await listPosts(offset, PAGE_SIZE, { author: author.id });
    if (!list || !list.posts.length) return null;
    return { kind: 'author', author, posts: list.posts, page: route.page, pages: pages(list.total) };
  }
  const term = await findTerm(route.type, route.slug);
  if (!term) return null;
  const list = await listPosts(offset, PAGE_SIZE, { [route.type === 'category' ? 'categories' : 'tags']: term.id });
  if (!list || !list.posts.length) return null;
  return { kind: route.type, term, posts: list.posts, page: route.page, pages: pages(list.total) };
});

export const loadPost = cache((slug: string) => getPost(slug));

/** The canonical path of a route, with the trailing slash the live site uses. */
export function routePath(route: BlogRoute) {
  const paged = (root: string, page: number) => (page === 1 ? root : `${root}page/${page}/`);
  if (route.type === 'home') return paged('/blog/', route.page);
  if (route.type === 'post') return `/blog/${route.slug}/`;
  return paged(`/blog/${route.type}/${route.slug}/`, route.page);
}
