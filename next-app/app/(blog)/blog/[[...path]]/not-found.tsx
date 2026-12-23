import BlogShell from '@/components/blog/BlogShell';
import Icon from '@/components/ds/Icon';

/** Shown for blog URLs that match no post, category, tag, author or page (status 404). */
export default function BlogNotFound() {
  return (
    <BlogShell>
      <title>Page not found | Scout Blog</title>
      <meta name="robots" content="noindex" />
      <div className="sc-wrap b-missing">
        <p className="sc-tag">404</p>
        <h1>We couldn’t find that article</h1>
        <p className="sc-lead">It may have been moved, renamed or unpublished. The latest articles are on the blog home page.</p>
        <div className="b-missing-actions">
          <a className="sc-btn" href="/blog/">Browse the blog<Icon name="arrow" /></a>
          <a className="sc-btn sc-btn-quiet" href="/">Go to the homepage</a>
        </div>
      </div>
    </BlogShell>
  );
}
