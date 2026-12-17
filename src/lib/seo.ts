import { site, social } from '@/content/data';

export const siteUrl = 'https://joaofsantos.com';

export const defaultDescription =
  'João Santos is a Senior Product Engineer in Lisbon who ships whole web products in React and TypeScript, lately with AI inside them. Formerly at Automattic (Tumblr, Day One), Carlsberg Group and Bynder. Available now for remote roles on European hours.';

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
    'Growth engineering',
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
