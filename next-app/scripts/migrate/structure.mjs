// Names and folders for the generated components, and grouping for page folders.
const c = (dir, name, props = '') => ({ dir, name, props });

const contact = (logo, badgeAlt) => c('modals', 'ContactModal', ` logo="${logo}" badgeAlt="${badgeAlt}"`);

/** Automatic block name -> component. Several blocks may map to one component. */
export const COMPONENTS = {
  Navbar: c('layout', 'Navbar'),
  Navbar2: c('layout', 'Navbar'),
  Navbar3: c('layout', 'LandingNavbar'),
  OffcanvasRight: c('layout', 'MobileMenu'),
  OffcanvasRight2: c('layout', 'MobileMenu'),
  ThemeHeader: c('layout', 'BlogHeader'),
  SideAside: c('layout', 'BlogSideMenu'),
  Sidebar: c('layout', 'BlogSidebar'),
  ScrollableModal3: contact('/Images/Scout.webp', 'gdpr logo'),
  ScrollableModal: contact('/Images/ScoutIT-AI-Main-Logo.svg', 'gdpr logo'),
  ScrollableModal4: contact('/Images/ScoutIT-AI-Main-Logo.svg', 'gdpr logo'),
  ScrollableModal5: contact('/Images/Scout.webp', 'Capterra Shortlist 2024 badge'),
  ScrollableModal2: c('modals', 'TrialModal'),
  ScrollableModal6: c('modals', 'TrialModal'),
  CaseStudy: c('sections', 'LandingCaseStudies'),
  CustomerSuccessSection: c('sections', 'CustomerSuccess'),
  // Site footers are replaced by components/site/SiteFooter (generate.mjs), so the Solutions
  // testimonials block is now the first plain <div> block found.
  Div: c('sections', 'SolutionTestimonials'),
  FaqSectionNew: c('sections', 'FaqSection'),
  FAQ: c('sections', 'LandingFaq'),
  LatestInsights: c('sections', 'LatestInsights'),
  MobileAlign: c('sections', 'FeatureHighlights'),
  NetworkSection2: c('sections', 'NetworkFirstStep'),
  NetworkSection22: c('sections', 'NetworkNextStep'),
  NetworkSection23: c('sections', 'NetworkFreeTrial'),
  RPIAd: c('sections', 'RpiPromo'),
  Testimonial: c('sections', 'Testimonials'),
  WhyChooseScouitIt: c('sections', 'WhyChooseScout'),
};

/** Turn a generated component body into its parameterised form. */
export function parameterise(name, jsx) {
  if (name !== 'ContactModal') return { jsx, signature: '' };
  return {
    jsx: jsx
      .replace('src="/Images/Scout.webp"', 'src={logo}')
      .replace(/alt="gdpr logo"/g, 'alt={badgeAlt}'),
    signature: '{ logo, badgeAlt }: { logo: string; badgeAlt: string }',
  };
}

/** Route groups organise app/(site) without changing any URL. */
export function routeGroup(urlPath) {
  const parts = urlPath.slice(1).split('/');
  if (parts.length > 1 || urlPath === '/') return ''; // already in feature/, Solutions/ or lu/
  const file = parts[0].replace(/\.html$/, '');
  if (/^(Privacy-policy|Term-condition|legalnotice)$/.test(file)) return '(legal)';
  if (/^(Documentation|Help-guide|Case-Studies|SiteMap|Error)$/.test(file)) return '(resources)';
  if (/^(contact-us|executiveleadership|meeting-scheduled|submission-success)$/.test(file)) return '(company)';
  if (/case[- ]?stud|mttr|fortune200|itreliabilityreporting|^promise-theory-|-promise-theory/i.test(file)) return '(case-studies)';
  return '(product)';
}
