import type { Metadata } from 'next';

import { site, social } from '@/content/data';

export const siteUrl = 'https://joaofsantos.com';

export const defaultDescription =
  'João Santos is a Software Engineer based in Portugal, working remotely. Ten-plus years building React and TypeScript web apps, offline-first PWAs and front-end architecture for teams at Automattic (Day One, Tumblr), Carlsberg Group and Bynder.';

/** Per-page metadata with a canonical URL and matching Open Graph tags. */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  draft = false
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  /** Draft pages still contain placeholders: keep them out of search results. */
  draft?: boolean;
}): Metadata {
  return {
    ...(draft ? { robots: { index: false, follow: true } } : {}),
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: site.name, locale: 'en_GB' },
    twitter: { card: 'summary', title, description }
  };
}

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
  address: { '@type': 'PostalAddress', addressCountry: 'PT' },
  knowsAbout: [
    'React',
    'TypeScript',
    'JavaScript',
    'Progressive web apps',
    'Offline-first web applications',
    'Microfrontends',
    'GraphQL',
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
