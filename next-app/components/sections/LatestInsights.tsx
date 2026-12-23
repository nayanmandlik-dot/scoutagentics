import BlogCards from './BlogCards';

/** "Latest insights from scout" on the solution pages. */
export default function LatestInsights() {
  return (
    <BlogCards
      title="Latest insights from scout"
      lead="Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies."
      slugs={['complete-guide-to-ai-powered-network-monitoring', 'network-observability-vs-traditional-monitoring-2025-comparison', '10-signs-your-network-monitoring-needs-an-upgrade']}
      ratio="16 / 9"
      more
    />
  );
}
