import { site, social } from '@/content/data';

export const siteUrl = 'https://joaofsantos.com';

export const defaultDescription =
  'João Santos is a Software Engineer in Lisbon, Portugal, working remotely. 13 years building web products in React and TypeScript and across the stack, and lately AI features: the tools behind an in-app assistant at Maio Labs. Before that, Automattic (Day One, Tumblr), Carlsberg Group and Bynder.';

const sameAs = social.filter((item) => item.key === 'linkedin' || item.key === 'github').map((item) => item.url);

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: site.name,
  alternateName: ['João F. Santos', 'Joao Santos'],
  url: siteUrl,
  email: `mailto:${site.email}`,
  jobTitle: site.role,
  description: defaultDescription,
  address: { '@type': 'PostalAddress', addressLocality: 'Lisbon', addressCountry: 'PT' },
  knowsAbout: [
    'React',
    'TypeScript',
    'JavaScript',
    'Next.js',
    'Node.js',
    'Bun',
    'PostgreSQL',
    'GraphQL',
    'Model API integration',
    'AI agents and tool use',
    'Role-based access control',
    'Progressive web apps',
    'Offline-first web applications',
    'Micro-frontends',
    'Design systems',
    'A/B testing',
    'AWS',
    'Cloudflare',
    'Terraform',
    'Front-end architecture',
    'System design'
  ],
  sameAs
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
