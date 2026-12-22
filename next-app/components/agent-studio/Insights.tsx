import './insights.css';
import type { ReactNode } from 'react';
import { allPosts, postUrl, taxonomy } from '@/lib/blog';
import InsightsCarousel, { type Article } from './InsightsCarousel';

/** Agent Studio's articles, first one in front. Change a slug here to swap an article; everything else comes from the blog. */
const AGENT_STUDIO = [
  'ai-agent-governance-enterprise-framework',
  'trusted-ai-agents-framework-enterprise-teams',
  'ai-agent-security-enterprise-trust-gap',
  'ai-risk-management-agentic-ai-deployments',
  'the-intervention-window-ai-agent-governance',
];

function articles(slugs: string[]): Article[] {
  const posts = allPosts();
  const { authors, categories } = taxonomy();
  return slugs.map((slug) => {
    const post = posts.find((p) => p.slug === slug);
    if (!post) throw new Error(`Insights: no blog post called "${slug}"`);
    const author = authors[post.author];
    const small = post.card.img.src;
    // The first picture in the article is the large version of the card picture.
    const large = post.contentHtml.match(/<img[^>]*?\ssrc="([^"]+)"/)?.[1] ?? small;
    return {
      href: postUrl(slug),
      title: post.title,
      text: post.seo.meta.find((m) => m.name === 'description')?.content ?? post.card.excerpt,
      category: categories[post.primaryCategory].name,
      date: post.dateText,
      readingTime: post.readingTime,
      author: author.name,
      avatar: author.avatar.src,
      image: { src: large, srcSet: large === small ? undefined : `${small} 390w, ${large} 1024w`, alt: post.card.img.alt ?? '' },
    };
  });
}

type Props = { title?: ReactNode; lead?: string; slugs?: string[] };

/** "Latest insights" carousel, shared by Agent Studio (the defaults), Mission Control and the Assessment page. */
export default function Insights({
  title = <>Latest insights on <span>agent governance</span></>,
  lead = 'Explore expert perspectives on building, securing, and governing AI agents in the enterprise.',
  slugs = AGENT_STUDIO,
}: Props) {
  return (
    <section className="in" aria-labelledby="insights-title">
      <div className="container">
        <div className="in-head">
          <h2 id="insights-title">{title}</h2>
          <p className="in-lead">{lead}</p>
        </div>
        <InsightsCarousel articles={articles(slugs)} />
      </div>
    </section>
  );
}
