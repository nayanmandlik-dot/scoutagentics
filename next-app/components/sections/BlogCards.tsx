import type { CSSProperties, ReactNode } from 'react';
import { allPosts, type Post, postUrl, taxonomy } from '@/lib/blog';
import CardPicture from '../blog/CardPicture';
import Icon from '../ds/Icon';
import './blog-cards.css';

/** The post's short description, or the opening sentence of the article when that description breaks off half-way. */
function summary(post: Post) {
  const text = post.seo.meta.find((m) => m.name === 'description')?.content;
  if (text && /[.!?]$/.test(text)) return text;
  return post.card.excerpt?.replace(/^Introduction /, '').match(/^.*[.!?](?=\s)/)?.[0] ?? text ?? '';
}

const cards = (slugs: string[]) => {
  const [posts, { categories }] = [allPosts(), taxonomy()];
  return slugs.map((slug) => {
    const post = posts.find((p) => p.slug === slug);
    if (!post) throw new Error(`BlogCards: no blog post called "${slug}"`);
    return {
      slug,
      post,
      title: post.title,
      text: summary(post),
      category: categories[post.primaryCategory].name,
      day: post.date.slice(0, 10),
      date: post.dateText,
      reading: `${parseInt(post.readingTime, 10)} min read`,
    };
  });
};

const line = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

type Props = {
  /** Put the coloured part in a <span>. */
  title: ReactNode;
  lead: string;
  /** Three articles, by the last part of their address. Everything on the cards comes from the blog. */
  slugs: [string, string, string];
  /** Show the "View more blogs" button. */
  more?: boolean;
};

/** "Latest insights …": three equal blog cards, used on every page with a blog section. */
export default function BlogCards({ title, lead, slugs, more = false }: Props) {
  return (
    <section className="hcb" aria-labelledby="hcb-title">
      <div className="hcb-wrap">
        <div className="hcb-head" data-reveal="">
          <h2 id="hcb-title">{title}</h2>
          <p>{lead}</p>
        </div>
        <div className="hcb-grid">
          {cards(slugs).map((c, i) => (
            <div key={c.slug} className="hcb-cell" data-reveal="" style={{ '--i': i } as CSSProperties}>
              <article className="hcb-card">
                <CardPicture post={c.post} className="hcb-media" />
                <p className="hcb-tag">{c.category}</p>
                <h3><a href={postUrl(c.slug)}>{c.title}</a></h3>
                <p className="hcb-text">{c.text}</p>
                <div className="hcb-foot">
                  <p className="hcb-meta">
                    <span><svg {...line}><rect x="4" y="5.500" width="16" height="14.500" rx="3" /><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4" /></svg><time dateTime={c.day}>{c.date}</time></span>
                    <span><svg {...line}><circle cx="12" cy="12" r="8.500" /><path d="M12 7.500V12l3 2" /></svg>{c.reading}</span>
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
