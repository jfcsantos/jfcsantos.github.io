import { site, social } from '@/content/data';
import { entryName, isPublished, workPath, type WorkEntry } from '@/lib/work';

export const siteUrl = 'https://joaofsantos.com';

export const defaultDescription = `Senior Product Engineer based in Lisbon. ${site.lede} ${site.past}`;

/** 1200 × 630, for link previews. */
export const shareImage = { path: '/og.png', width: 1200, height: 630, alt: `${site.name}, ${site.role}` };

const sameAs = social.filter((item) => item.key === 'linkedin' || item.key === 'github').map((item) => item.url);

export const person = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: site.name,
  alternateName: ['João F. Santos', 'Joao Santos'],
  url: siteUrl,
  email: `mailto:${site.email}`,
  jobTitle: site.role,
  description: defaultDescription,
  address: { '@type': 'PostalAddress', addressLocality: 'Lisbon', addressCountry: 'PT' },
  alumniOf: [
    { '@type': 'Organization', name: 'Maio Labs' },
    { '@type': 'Organization', name: 'Automattic', url: 'https://automattic.com/' },
    { '@type': 'Organization', name: 'Carlsberg Group', url: 'https://www.carlsberggroup.com/' },
    { '@type': 'Organization', name: 'Bynder', url: 'https://www.bynder.com/' },
    { '@type': 'Organization', name: 'Cancer Research UK', url: 'https://www.cancerresearchuk.org/' }
  ],
  knowsAbout: [
    'Product engineering',
    'Product development',
    'Product experimentation',
    'Web application architecture',
    'Technical leadership',
    'AI-powered applications',
    'Frontend performance',
    'Signup and onboarding flows',
    'Subscription products',
    'React',
    'TypeScript',
    'JavaScript',
    'Next.js',
    'Node.js',
    'Bun',
    'PostgreSQL',
    'GraphQL',
    'AI agents and tool use',
    'Role-based access control',
    'Progressive web apps',
    'Offline-first web applications',
    'Micro-frontends',
    'Design systems',
    'A/B testing',
    'AWS',
    'Cloudflare',
    'Terraform'
  ],
  sameAs
};

export const personSchema = {
  '@context': 'https://schema.org',
  ...person
};

export const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${siteUrl}/#profile`,
  url: `${siteUrl}/`,
  name: `${site.name} · ${site.role}`,
  inLanguage: 'en',
  mainEntity: person
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  url: siteUrl,
  name: site.name,
  description: defaultDescription,
  inLanguage: 'en',
  author: { '@id': `${siteUrl}/#person` }
};

/** The home page's selected work, in its order, linking to each case study. */
export function selectedWorkSchema(entries: WorkEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${siteUrl}/#work`,
    name: 'Selected work',
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entryName(entry),
      url: isPublished(entry) ? `${siteUrl}${workPath(entry)}` : `${siteUrl}/#${entry.id}`
    }))
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`
    }))
  };
}

export function articleSchema({ title, description, path }: { title: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    description,
    url: `${siteUrl}${path}`,
    mainEntityOfPage: `${siteUrl}${path}`,
    inLanguage: 'en',
    author: { '@id': `${siteUrl}/#person` },
    publisher: { '@id': `${siteUrl}/#person` }
  };
}
