import { careerYears, site, social } from '@/content/data';
import { entryName, type WorkEntry } from '@/lib/work';

/** The production origin, with no trailing slash. Every canonical, sitemap, feed and structured-data URL starts here. */
export const siteUrl = 'https://joaofsantos.com';

export const absolute = (path: string) => `${siteUrl}${path}`;

/** Titles and descriptions of the indexable pages, used in the page head, the share card and the structured data. */
export const pages = {
  home: {
    title: `${site.name} | ${site.role} in Lisbon`,
    description: `${site.role} based in Lisbon with ${careerYears} years of experience building web and AI products. Previously at Automattic, Carlsberg and Bynder.`
  },
  work: {
    title: `Work History | ${site.name}, ${site.role}`,
    description: `${site.name}’ engineering experience at Automattic, Carlsberg, Bynder and Maio Labs, covering product development, AI applications and technical leadership.`
  }
};

/** Title for any other page: its own name, then mine. */
export const pageTitle = (name: string) => `${name} | ${site.name}`;

/** The 1.91:1 link-preview card, rendered at twice 1200 × 630 so it stays sharp on high-density screens. */
export const shareImage = { path: '/og.png', width: 2400, height: 1260, alt: `${site.name}, ${site.role}` };

const language = 'en-GB';

/** Stable identifiers: every page's structured data points at the same person and website. */
const ids = { person: absolute('/#person'), website: absolute('/#website') };
const ref = { person: { '@id': ids.person }, website: { '@id': ids.website } };

const person = {
  '@type': 'Person',
  '@id': ids.person,
  name: site.name,
  alternateName: ['João F. Santos', 'Joao Santos'],
  url: absolute('/'),
  email: site.email,
  jobTitle: site.role,
  description: pages.home.description,
  address: { '@type': 'PostalAddress', addressLocality: 'Lisbon', addressCountry: 'PT' },
  // Former employers and my university. No `worksFor`: none of these is a current employer.
  alumniOf: [
    { '@type': 'Organization', name: 'Maio Labs' },
    { '@type': 'Organization', name: 'Automattic', url: 'https://automattic.com/' },
    { '@type': 'Organization', name: 'Carlsberg Group', url: 'https://www.carlsberggroup.com/' },
    { '@type': 'Organization', name: 'Bynder', url: 'https://www.bynder.com/' },
    { '@type': 'Organization', name: 'Cancer Research UK', url: 'https://www.cancerresearchuk.org/' },
    { '@type': 'CollegeOrUniversity', name: 'Universidade Nova de Lisboa' }
  ],
  knowsAbout: [
    'Product engineering',
    'Full-stack development',
    'Frontend architecture',
    'React',
    'TypeScript',
    'JavaScript',
    'Next.js',
    'Node.js',
    'Bun',
    'Elysia.js',
    'PostgreSQL',
    'GraphQL',
    'AWS',
    'Cloudflare',
    'AI application development',
    'AI agents and tool use',
    'Role-based access control',
    'Offline-first applications',
    'Data synchronisation',
    'Micro-frontends',
    'Design systems',
    'Product experimentation',
    'A/B testing',
    'Engineering leadership'
  ],
  sameAs: social.filter((item) => item.key === 'linkedin').map((item) => item.url)
};

const website = {
  '@type': 'WebSite',
  '@id': ids.website,
  url: absolute('/'),
  name: site.name,
  description: pages.home.description,
  inLanguage: language,
  publisher: ref.person
};

/**
 * Everything a page says about itself, as one JSON-LD graph: the person and the website, which every page shares, then
 * the page's own nodes.
 */
export const graph = (nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': [person, website, ...nodes] });

/** The page itself. A profile page's main entity is me; the others are about me. */
export function webPage(
  type: 'ProfilePage' | 'WebPage' | 'CollectionPage',
  { path, name, description, breadcrumb }: { path: string; name: string; description: string; breadcrumb?: boolean }
) {
  return {
    '@type': type,
    '@id': `${absolute(path)}#webpage`,
    url: absolute(path),
    name,
    description,
    inLanguage: language,
    isPartOf: ref.website,
    about: ref.person,
    ...(type === 'ProfilePage' ? { mainEntity: ref.person } : {}),
    ...(breadcrumb ? { breadcrumb: { '@id': `${absolute(path)}#breadcrumb` } } : {})
  };
}

/** The home page's selected work, in its order, each pointing at its section of the home page. */
export function selectedWorkSchema(entries: WorkEntry[]) {
  return {
    '@type': 'ItemList',
    '@id': absolute('/#selected-work'),
    name: 'Selected work',
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entryName(entry),
      description: entry.data.blurb?.join(' '),
      url: absolute(`/#${entry.id}`)
    }))
  };
}

/** The trail ends at the page it is on, whose `webPage` should then pass `breadcrumb: true`. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absolute(trail[trail.length - 1].path)}#breadcrumb`,
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path)
    }))
  };
}

/** A post or case study. Dates are given only when the content records them; none are made up at build time. */
export function articleSchema({
  title,
  description,
  path,
  topic,
  published,
  updated
}: {
  title: string;
  description: string;
  path: string;
  topic?: string;
  published?: string;
  updated?: string;
}) {
  return {
    '@type': 'TechArticle',
    '@id': `${absolute(path)}#article`,
    headline: title,
    description,
    url: absolute(path),
    mainEntityOfPage: absolute(path),
    image: absolute(shareImage.path),
    inLanguage: language,
    isPartOf: ref.website,
    author: ref.person,
    publisher: ref.person,
    ...(topic ? { about: topic } : {}),
    ...(published ? { datePublished: published } : {}),
    ...(updated ?? published ? { dateModified: updated ?? published } : {})
  };
}
