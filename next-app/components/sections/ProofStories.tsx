type Story = { href: string; image: string; imageAlt: string; title: string; text: string };

function StoryCard({ story, featured = false }: { story: Story; featured?: boolean }) {
  return (
    <a href={story.href} className={`cs-proof-card ${featured ? 'cs-proof-card-featured h-100' : 'cs-proof-card-horizontal'}`}>
      <div className={featured ? 'cs-proof-media cs-proof-media-featured' : 'cs-proof-media'}>
        <img src={story.image} alt={story.imageAlt} loading="lazy" />
      </div>
      <div className="cs-proof-body">
        <h3 className="cs-proof-title">{story.title}</h3>
        <p className="cs-proof-text">{story.text}</p>
        <span className="cs-proof-link">Read the full story <i className="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
      </div>
    </a>
  );
}

type Props = { topic: string; description: string; stories: [Story, Story]; featured: Story };

/** "Proof that … works": two case studies beside a featured one. */
export default function ProofStories({ topic, description, stories, featured }: Props) {
  return (
    <section className="cs-proof-section py-5">
      <div className="container">
        <div className="text-center mb-5 cs-proof-header">
          <h2 className="success-section-title">Proof that <span className="cs-proof-accent">{topic}</span> works</h2>
          <p className="success-section-description">{description}</p>
        </div>
        <div className="row g-4 cs-proof-grid">
          <div className="col-lg-6 col-12">
            <div className="d-flex flex-column h-100 gap-4">
              {stories.map((story) => <StoryCard key={story.href} story={story} />)}
            </div>
          </div>
          <div className="col-lg-6 col-12"><StoryCard story={featured} featured /></div>
        </div>
        <div className="text-center mt-4 cs-proof-cta">
          <a href="/Case-Studies.html" className="btn cs-proof-cta-btn"> Read more case studies &ensp;<i className="fa-solid fa-arrow-right"></i> </a>
        </div>
      </div>
    </section>
  );
}
