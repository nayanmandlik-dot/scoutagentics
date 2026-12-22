type Story = { href: string; image: string; title: string; text: string };

/** Text, pictures and links are the live site's. The first two sit on the left, the last is the large one. */
const STORIES: [Story, Story, Story] = [
  {
    href: '/multiagentpromisethoerycasestudy.html', image: '/Images/case-studies/meta-image-promise-theory-case-study-3.webp',
    title: 'Coordinating Multi-Agents with Promise Theory',
    text: 'Scout used Promise Theory to coordinate autonomous AI agents through verifiable promises and continuous trust verification.',
  },
  {
    href: '/agentdriftpromisetheorycasestudy.html', image: '/Images/case-studies/meta-image-promise-theory-case-study-1.webp',
    title: 'Stopping Agent Drift with Promise Theory Governance',
    text: 'Scout used Promise Theory governance to detect agent drift, prevent out-of-scope actions, and verify autonomous decisions before execution.',
  },
  {
    href: '/swarmagentpromisetheorycasestudy.html', image: '/Images/case-studies/meta-image-promise-theory-case-study-4.webp',
    title: 'Scaling Swarm Agents Using Promise Theory',
    text: 'A US pharma distributor scaled from 25 to over 1,000 swarm agents with Promise Theory, cutting coordination latency from 9.1s to 220ms.',
  },
];

function Card({ story, featured = false }: { story: Story; featured?: boolean }) {
  return (
    <a href={story.href} className={`ags-proof-card ${featured ? 'ags-proof-card-featured h-100' : 'ags-proof-card-horizontal'}`}>
      <div className={featured ? 'ags-proof-media ags-proof-media-featured' : 'ags-proof-media'}>
        <img src={story.image} alt={story.title} loading="lazy" />
      </div>
      <div className="ags-proof-body">
        <h3 className="ags-proof-title">{story.title}</h3>
        <p className="ags-proof-desc">{story.text}</p>
        <span className="ags-proof-link">Read the full story <i className="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
      </div>
    </a>
  );
}

/** Agent Studio, "Proof that governed agents work": three case studies. Styles are in public/site/css/agentstudio.css. */
export default function Proof() {
  const [first, second, large] = STORIES;
  return (
    <section className="ags-proof">
      <div className="container">
        <div className="text-center ags-proof-header">
          <h2 className="ags-proof-heading">Proof that <span className="ags-gov-accent">governed agents</span> work</h2>
          <p className="ags-proof-text">See how teams use Scout&apos;s Promise Engine to build, coordinate, and govern autonomous AI agents.</p>
        </div>
        <div className="row g-4 ags-proof-grid">
          <div className="col-lg-6 col-12">
            <div className="d-flex flex-column h-100 gap-4"><Card story={first} /><Card story={second} /></div>
          </div>
          <div className="col-lg-6 col-12"><Card story={large} featured /></div>
        </div>
        <div className="text-center mt-4 ags-proof-cta">
          <a href="/Case-Studies.html" className="btn ags-proof-cta-btn">Read more case studies &ensp;<i className="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    </section>
  );
}
