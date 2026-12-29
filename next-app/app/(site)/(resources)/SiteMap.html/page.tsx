import { BookDemoButton } from '../../../../components/ds/BookDemo';
import { LEGAL_LINKS, LegalPage, LegalSection, legalMetadata } from '../../../../components/sections/LegalDoc';
import { columns, type FooterLink } from '../../../../components/site/footer-data';
import { CASE_STUDIES, UNLISTED } from '../../../../data/case-studies';
import { allPostLinks } from '../../../../lib/wordpress';

const PATH = '/SiteMap.html';

export const metadata = legalMetadata({
  path: PATH,
  title: 'Sitemap | Scout Agentics',
  description: 'Find any page on the Scout website: products, features, solutions, case studies, help guides, documentation, blog articles, company and legal pages.',
});

const footer = (title: string) => columns.find((c) => c.title === title)!.links;

const PRODUCTS: FooterLink[] = [
  { label: 'AI-Powered Monitoring Features', href: '/AI-feature.html' },
  { label: 'Central Monitoring Dashboard', href: '/feature/dashboard.html' },
  { label: 'Application Management', href: '/feature/application-manage1.html' },
  { label: 'Integrations', href: '/integration-internal-link.html' },
  { label: 'Web Application Monitoring Use Cases', href: '/wep-app-usecase.html' },
  { label: 'AI Agent Governance Assessment', href: '/governance-assessment.html' },
  { label: 'Pricing', href: '/Pricing-Page.html' },
  { label: 'Product Comparison', href: '/Product-Compare.html' },
];
const BY_TEAM: FooterLink[] = [
  { label: 'DevOps Teams', href: '/Solutions/ForDevOpsTeams.html' },
  { label: 'SRE Teams', href: '/Solutions/ForSRETeamsUsecase.html' },
  { label: 'Startups', href: '/Solutions/ForStartupsusecase.html' },
  { label: 'Service Providers', href: '/Solutions/ServiceProviderSolution.html' },
  { label: 'FinOps and Cost Optimization', href: '/Solutions/FinOpsAndCostOptimization.html' },
];
const BY_INDUSTRY: FooterLink[] = [
  { label: 'Healthcare and Life Sciences', href: '/Solutions/HealthcareandLifeSciences.html' },
  { label: 'Retail and E-Commerce', href: '/Solutions/RetailandE-commerce.html' },
];
const GUIDES: FooterLink[] = [
  { label: 'Dashboard Overview', href: '/dashboard-overview.html' },
  { label: 'App Overview', href: '/app-overview.html' },
  { label: 'Alert Policy Overview', href: '/alert-policy.html' },
  { label: 'Monitoring Points', href: '/monitoring-points.html' },
];

/** The blog articles. If WordPress cannot be reached while the site is being built, the page is built without them and fills in later. */
async function posts() {
  try {
    return await allPostLinks();
  } catch (error) {
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    return [];
  }
}

const TOC = ['Home', 'Products', 'Features', 'Solutions', 'Resources', 'Case Studies', 'Company', 'Legal', 'Blog']
  .map((label) => ({ id: label.toLowerCase().replace(' ', '-'), label }));

function Links({ links }: { links: FooterLink[] }) {
  return <ul className="ldoc-links">{links.map((l) => <li key={`${l.label}-${l.href}`}><a href={l.href}>{l.label}</a></li>)}</ul>;
}

export default async function Page() {
  const articles = await posts();
  return (
    <LegalPage
      id="pg-SiteMap"
      path={PATH}
      title="Sitemap"
      lead="Explore everything on Scout — find any page, all in one place."
      action={<BookDemoButton type="button" className="ldoc-action" title="Schedule a Demo">Take a Product Tour</BookDemoButton>}
      toc={TOC}
    >
      <LegalSection id="home" title="Home">
        <Links links={[{ label: 'Scout home page', href: '/' }]} />
      </LegalSection>
      <LegalSection id="products" title="Products">
        <Links links={PRODUCTS} />
      </LegalSection>
      <LegalSection id="features" title="Features">
        <Links links={footer('Features')} />
      </LegalSection>
      <LegalSection id="solutions" title="Solutions">
        <Links links={footer('Solutions')} />
        <h3>By team</h3>
        <Links links={BY_TEAM} />
        <h3>By industry</h3>
        <Links links={BY_INDUSTRY} />
      </LegalSection>
      <LegalSection id="resources" title="Resources">
        <Links links={footer('Resources')} />
        <h3>Help guides</h3>
        <Links links={GUIDES} />
      </LegalSection>
      <LegalSection id="case-studies" title="Case Studies">
        <Links links={[{ label: 'All case studies', href: '/Case-Studies.html' }, ...[...CASE_STUDIES, ...UNLISTED].map((c) => ({ label: c.title, href: c.href }))]} />
      </LegalSection>
      <LegalSection id="company" title="Company">
        <Links links={footer('Company')} />
      </LegalSection>
      <LegalSection id="legal" title="Legal">
        <Links links={LEGAL_LINKS} />
      </LegalSection>
      <LegalSection id="blog" title="Blog">
        <Links links={[{ label: 'Blog home', href: '/blog/' }, ...articles.map((a) => ({ label: a.title, href: a.href }))]} />
      </LegalSection>
    </LegalPage>
  );
}
