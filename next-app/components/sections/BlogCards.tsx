import type { CSSProperties, ReactNode } from 'react';
import { img } from '@/components/blog/images';
import { clip, getPost, listPosts, postUrl, rankMathHead, SITE, type WpPost } from '@/lib/wordpress';
import Icon from '../ds/Icon';
import './cards.css';

/**
 * The posts to show, live from WordPress like the blog itself. A post that has been taken down is replaced
 * by the newest post that is not already shown, so the section always has its three cards.
 */
async function load(slugs: string[]) {
  const found = (await Promise.all(slugs.map(getPost))).filter((p): p is WpPost => p !== null);
  if (found.length < slugs.length) {
    const latest = await listPosts(0, slugs.length * 2);
    for (const post of latest?.posts ?? []) if (found.length < slugs.length && !found.some((f) => f.id === post.id)) found.push(post);
  }
  return Promise.all(found.map(async (post) => ({ post, text: await summary(post) })));
}

/** The post's SEO description when Rank Math gives one that is a whole sentence, else its opening words. */
async function summary(post: WpPost) {
  const { description } = await rankMathHead(`${SITE}${postUrl(post.slug)}`);
  return description && /[.!?]$/.test(description) ? description : clip(post.excerpt, 170);
}

const line = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

type Props = {
  /** Put the coloured part in a <span>. */
  title: ReactNode;
  lead: string;
  /** Three articles, by the last part of their address. Everything on the cards comes from WordPress. */
  slugs: [string, string, string];
  /** Shape of the pictures. "16 / 9" suits a mix of older and newer blog pictures. */
  ratio?: string;
  /** Show the "View more blogs" button. */
  more?: boolean;
};

/** "Latest insights …": three equal blog cards, used on every page with a blog section. */
export default async function BlogCards({ title, lead, slugs, ratio = '3 / 2', more = false }: Props) {
  const cards = await load(slugs);
  return (
    <section className="hcb" aria-labelledby="hcb-title" style={{ '--ratio': ratio } as CSSProperties}>
      <div className="hcb-wrap">
        <div className="hcb-head" data-reveal="">
          <h2 id="hcb-title">{title}</h2>
          <p>{lead}</p>
        </div>
        <div className="hcb-grid">
          {cards.map(({ post, text }, i) => (
            <div key={post.id} className="hcb-cell" data-reveal="" style={{ '--i': i } as CSSProperties}>
              <article className="hcb-card">
                <div className="hcb-media">{post.image && img(post.image, { sizes: '(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 420px' })}</div>
                {post.categories[0] && <p className="hcb-tag">{post.categories[0].name}</p>}
                <h3><a href={postUrl(post.slug)}>{post.title}</a></h3>
                <p className="hcb-text">{text}</p>
                <div className="hcb-foot">
                  <p className="hcb-meta">
                    <span><svg {...line}><rect x="4" y="5.500" width="16" height="14.500" rx="3" /><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4" /></svg><time dateTime={post.published}>{post.dateText}</time></span>
                    <span><svg {...line}><circle cx="12" cy="12" r="8.500" /><path d="M12 7.500V12l3 2" /></svg>{post.minutes} min read</span>
                  </p>
                  <span className="hcb-more" aria-hidden="true">Read More<Icon name="arrow" /></span>
                </div>
              </article>
            </div>
          ))}
        </div>
        {more && <p className="hcb-all"><a href="/blog/">View more blogs<Icon name="arrow" /></a></p>}
      </div>
    </section>
  );
}
