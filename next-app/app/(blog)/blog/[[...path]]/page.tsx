import { notFound } from 'next/navigation';
import BlogShell from '@/components/blog/BlogShell';
import ListView from '@/components/blog/ListView';
import PostView from '@/components/blog/PostView';
import Seo from '@/components/seo/Seo';
import { allPosts, pageMeta, PER_PAGE, postsFor, resolveRoute, routes } from '@/lib/blog';

export const dynamicParams = false;

export function generateStaticParams() {
  return routes().map((r) => ({ path: r.key ? r.key.split('/') : [] }));
}

export default async function BlogPage({ params }: { params: Promise<{ path?: string[] }> }) {
  const route = resolveRoute((await params).path);
  if (!route) notFound();
  const { seo } = pageMeta(route);

  if (route.type === 'post') {
    const post = allPosts().find((p) => p.slug === route.slug)!;
    return (
      <>
        <Seo seo={seo} />
        <BlogShell><PostView post={post} /></BlogShell>
      </>
    );
  }

  const size = PER_PAGE[route.type];
  const list = route.type === 'home' ? allPosts() : postsFor(route.type, route.term);
  const posts = list.slice((route.page - 1) * size, route.page * size);
  const pages = Math.ceil(list.length / size);

  return (
    <>
      <Seo seo={seo} />
      <BlogShell><ListView posts={posts} kind={route.type === 'home' ? undefined : route.type} term={route.type === 'home' ? undefined : route.term} page={route.page} pages={pages} /></BlogShell>
    </>
  );
}
