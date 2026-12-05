import type { MetadataRoute } from 'next';

import { posts, projects, toolsDraft } from '@/content/data';
import { siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/work/',
    '/case-studies/',
    ...projects.filter((project) => !project.draft).map((project) => `/case-studies/${project.slug}/`),
    '/posts/',
    ...posts.filter((post) => !post.draft).map((post) => `/posts/${post.slug}/`),
    ...(toolsDraft ? [] : ['/tools/']),
    '/contact/'
  ];
  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.7
  }));
}
