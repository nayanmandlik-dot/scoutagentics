// Footer content. Links and legal text are the live site's; the design follows the 2026 footer mockup.

export type FooterLink = { label: string; href: string };

export const newsletter = {
  title: 'Join our newsletter',
  description: 'Stay informed with our latest insights and updates plus industry trends- subscribe to our newsletter today!',
  placeholder: 'Enter your email',
  emailLabel: 'Email address',
  consent: 'I agree to receive other communications from scout.',
  submit: 'Subscribe',
  messages: {
    invalidEmail: 'Please enter a valid email address.',
    consent: 'Please agree to receive communications to continue.',
    submitting: 'Submitting…',
    success: 'Thanks for subscribing!',
    failed: 'Something went wrong. Please try again.',
    network: 'Network error. Please try again.',
  },
};

export const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Features',
    links: [
      { label: 'Agent Studio', href: '/feature/agentstudio.html' },
      { label: 'Centralized Agent Ops', href: '/Solutions/missioncontrol.html' },
      { label: 'Agentic Assessment & Discovery', href: '/assessment.html' },
      { label: 'Enterprise Event Intelligence', href: '/feature/eis.html' },
      { label: 'Reliability Intelligence Index (RI²)', href: '/feature/RPI-index.html' },
      { label: 'Promise Theory Governance', href: '/promise-theory.html' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Total Signal', href: '/feature/eis.html' },
      { label: 'Agentic Ignition', href: '/Solutions/atp.html' },
      { label: 'The Forge', href: '/feature/agentstudio.html' },
      { label: 'Ground Control', href: '/feature/agentstudio.html' },
      { label: 'Mission Control', href: '/Solutions/missioncontrol.html' },
      { label: 'Legacy Liftoff', href: '/Solutions/recodeIT.html' },
      { label: 'Healthcare AI Agents', href: '/Solutions/healthcare-ai-agent.html' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Help Guides', href: '/Help-guide.html' },
      { label: 'Case Studies', href: '/Case-Studies.html' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Documentation', href: '/Documentation.html' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Contact', href: '/contact-us.html' },
      { label: 'Leadership', href: '/executiveleadership.html' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/Privacy-policy.html' },
      { label: 'Terms of Service', href: '/Term-condition.html' },
      { label: 'Sitemap', href: '/SiteMap.html' },
      { label: 'Legal Notice', href: '/legalnotice.html' },
      { label: 'Subprocessors', href: '/legal/subprocessors.html' },
    ],
  },
];

export type Social = { label: string; href: string; icon: string };

const social = {
  facebook: { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61563679722770', icon: '/Images/social-media/Facebook.svg' },
  x: { label: 'X (Twitter)', href: 'https://x.com/ScoutITAi_ANI', icon: '/Images/social-media/X.svg' },
  instagram: { label: 'Instagram', href: 'https://www.instagram.com/scoutagentics/', icon: '/Images/social-media/Instagram.svg' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/company/99357118/', icon: '/Images/social-media/LinkedIn.svg' },
  youtube: { label: 'YouTube', href: 'https://www.youtube.com/@ScoutAgentics', icon: '/Images/social-media/Youtube.svg' },
} satisfies Record<string, Social>;

/** Round icons under the logo: the five accounts linked on the live site. */
export const brandSocials: Social[] = [social.facebook, social.linkedin, social.x, social.youtube, social.instagram];
/** Small icons at the right of the bottom bar (all five). */
export const bottomSocials: Social[] = [social.facebook, social.x, social.linkedin, social.youtube, social.instagram];

export const logo = { src: '/Images/Scout-footer.webp', alt: 'Scout', width: 378, height: 125 };

/** The homepage headline, repeated under the logo. */
export const tagline = 'Build, deploy and command AI agents with confidence.';

/** Bottom line, as on the live site. */
export const copyright = ['©2026 Scout. All rights reserved.', '2025 Scout-US66890549 Patent Pending'];
