type Post = { href: string; category: string; title: string };

const ReadLink = () => <span className="read-link">Read blog &ensp; <i className="fa-solid fa-arrow-right" style={{ color: '#0c6983' }}></i></span>;

type Props = { featured: Post & { image: string; imageAlt: string }; posts: Post[] };

/** "Latest insights from scout" with posts chosen for one topic. */
export default function TopicInsights({ featured, posts }: Props) {
  return (
    <section className="latest-insights py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="success-section-title">Latest insights from scout</h2>
          <p className="success-section-description">
            Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies.
          </p>
        </div>
        <div className="row g-4 align-items-stretch insights-grid">
          <div className="col-md-7">
            <a href={featured.href} className="blog-card featured-blog-card h-100">
              <img src={featured.image} className="card-img-top" alt={featured.imageAlt} loading="lazy" />
              <div className="card-body">
                <span className="badge blog-category-badge align-self-start">{featured.category}</span>
                <h3 className="card-title pt-3">{featured.title}</h3>
                <ReadLink />
              </div>
            </a>
          </div>
          <div className="col-md-5">
            <div className="d-flex flex-column h-100 gap-4 insights-side">
              {posts.map((post) => (
                <a key={post.href} href={post.href} className="blog-card compact-blog-card">
                  <div className="card-body">
                    <span className="badge blog-category-badge align-self-start">{post.category}</span>
                    <h3 className="card-title pt-2">{post.title}</h3>
                    <ReadLink />
                  </div>
                </a>
              ))}
              <a href="/blog/" className="btn btn-primary view-more-btn insights-view-more"> View more blogs &ensp;<i className="fa-solid fa-arrow-right"></i> </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
