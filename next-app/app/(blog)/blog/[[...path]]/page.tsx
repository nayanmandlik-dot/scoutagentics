import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogShell from '@/components/blog/BlogShell';
import ListView from '@/components/blog/ListView';
import PostView from '@/components/blog/PostView';
import { loadList, loadPost, parseRoute, routePath } from '@/lib/blog-routes';
import { allSlugs, categories, clip, postUrl, rankMathHead, SITE } from '@/lib/wordpress';

type Props = { params: Promise<{ path?: string[] }> };

// Pages are built once, then rebuilt in the background at most every 300 seconds (REVALIDATE in
// lib/wordpress.ts), or straight away when WordPress calls /api/revalidate. URLs that were not built
// ahead, such as new posts, render on their first visit.
export const revalidate = 300;
export const dynamicParams = true;

/** The home page, every post and the first page of each category. If WordPress is down, build none. */
export async function generateStaticParams() {
  try {
    const [posts, cats] = await Promise.all([allSlugs(), categories()]);
    return [
      { path: [] },
      ...posts.map((p) => ({ path: [p.slug] })),
      ...cats.map((c) => ({ path: ['category', c.slug] })),
    ];
  } catch (error) {
    console.warn(`[blog] WordPress unreachable at build time; pages will render on first visit. ${error}`);
    return [];
  }
}

const HOME_TITLE = 'Scout Blog | Agentic AI, AIOps & IT Operations Insights';
const HOME_DESCRIPTION = 'Explore the Scout Blog for insights on Agentic AI, AIOps, AI observability, IT operations, automation, and the latest technology trends and best practices.';
const MISSING: Metadata = { title: 'Page not found | Scout Blog', robots: { index: false } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = parseRoute((await params).path);
  if (!route) return MISSING;
  const url = `${SITE}${routePath(route)}`;

  if (route.type === 'post') {
    const post = await loadPost(route.slug);
    if (!post) return MISSING;
    const seo = await rankMathHead(url);
    const title = seo.title || `${post.title} | Scout Blog`;
    const description = seo.description || clip(post.excerpt);
    return {
      title, description,
      alternates: { canonical: url },
      robots: { index: true, follow: true, 'max-image-preview': 'large' },
      openGraph: {
        type: 'article', url, title: post.title, description, siteName: 'Scout',
        publishedTime: post.published, modifiedTime: post.updated,
        authors: post.author ? [post.author.name] : undefined,
        section: post.categories[0]?.name,
        tags: post.tags.map((t) => t.name),
        images: post.image ? [{ url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt }] : undefined,
      },
      twitter: { card: 'summary_large_image', title: post.title, description, images: post.image ? [post.image.src] : undefined },
    };
  }

  const list = await loadList(route);
  if (!list) return MISSING;
  const suffix = list.page > 1 ? ` - Page ${list.page} of ${list.pages}` : '';
  const name = list.author?.name ?? list.term?.name;
  const title = name ? `${name}${suffix} | Scout Blog` : list.page > 1 ? `Scout Blog${suffix}` : HOME_TITLE;
  const description = list.term?.description || list.author?.description
    || (name ? clip(`Scout articles ${list.kind === 'author' ? 'by' : 'about'} ${name}: ${list.posts.slice(0, 3).map((p) => p.title).join('; ')}.`) : HOME_DESCRIPTION);
  return {
    title, description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: 'website', url, title, description, siteName: 'Scout' },
    twitter: { card: 'summary', title, description },
  };
}

export default async function BlogPage({ params }: Props) {
  const route = parseRoute((await params).path);
  if (!route) notFound();

  if (route.type === 'post') {
    const post = await loadPost(route.slug);
    if (!post) notFound();
    const schema = {
      '@context': 'https://schema.org', '@type': 'BlogPosting',
      headline: post.title, description: clip(post.excerpt),
      datePublished: post.published, dateModified: post.updated,
      mainEntityOfPage: `${SITE}${postUrl(post.slug)}`,
      image: post.image?.src,
      author: post.author ? { '@type': 'Person', name: post.author.name, url: `${SITE}/blog/author/${post.author.slug}/` } : undefined,
      publisher: { '@type': 'Organization', name: 'Scout', logo: { '@type': 'ImageObject', url: `${SITE}/Images/Scout-footer.webp` } },
    };
    return (
      <BlogShell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <PostView post={post} />
      </BlogShell>
    );
  }

  const [list, cats] = await Promise.all([loadList(route), categories()]);
  if (!list) notFound();
  return (
    <BlogShell>
      <ListView {...list} categories={cats} />
    </BlogShell>
  );
}
