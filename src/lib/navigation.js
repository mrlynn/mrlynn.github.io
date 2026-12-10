/**
 * Single source of truth for site navigation.
 *
 * The header carries four destinations plus a "Get in touch" action. Work keeps
 * the /projects URL so existing links and search rankings hold. Podcasts,
 * consulting, art, social, tools and feeds are reachable from the footer.
 */

export const NAV_ITEMS = [
  { label: 'Work', path: '/projects' },
  { label: 'Writing', path: '/blog' },
  { label: 'Speaking', path: '/speaking' },
  { label: 'About', path: '/about' },
];

/**
 * A nav item is active on its own page and on anything nested under it, so
 * /projects/lancescope still highlights "Projects".
 */
export function isNavItemActive(pathname, item) {
  if (!pathname) return false;
  if (pathname === item.path) return true;
  return pathname.startsWith(`${item.path}/`);
}

export const SOCIAL_LINKS = {
  github: 'https://github.com/mrlynn',
  linkedin: 'https://linkedin.com/in/mlynn',
  instagram: 'https://instagram.com/mlynn',
  // Not rendered anywhere — the footer and /contact link GitHub and LinkedIn
  // only. It lives here so the Person node's sameAs in lib/structuredData.js
  // has one place to read every profile from.
  twitter: 'https://twitter.com/mlynn',
};

// Set this to the address you want published, e.g. 'michael@mlynn.org'.
// Left null deliberately: the footer and /contact omit the email row until
// you choose which address should be public.
export const CONTACT_EMAIL = null;

export const FOOTER_COLUMNS = [
  {
    title: 'Work',
    links: [
      { label: 'All projects', href: '/projects' },
      { label: 'Diagram generator', href: '/tools/generate-diagram' },
      { label: 'MongoDB introspector', href: '/tools/introspect' },
      { label: 'Open source', href: SOCIAL_LINKS.github, external: true },
    ],
  },
  {
    title: 'Writing',
    links: [
      { label: 'All posts', href: '/blog' },
      { label: 'RSS feed', href: '/feed.xml' },
      { label: 'Ask my AI', href: '/ask-ai' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'About Michael', href: '/about' },
      { label: 'Résumé', href: '/resume' },
      { label: 'Speaking', href: '/speaking' },
      { label: 'Podcasts', href: '/podcasts' },
      { label: 'Consulting', href: '/consulting' },
      { label: 'Art', href: '/art' },
      { label: 'Social', href: '/social' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Book a call', href: '/contact' },
      ...(CONTACT_EMAIL
        ? [{ label: 'Email', href: `mailto:${CONTACT_EMAIL}` }]
        : []),
      { label: 'GitHub', href: SOCIAL_LINKS.github, external: true },
      { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, external: true },
    ],
  },
];
