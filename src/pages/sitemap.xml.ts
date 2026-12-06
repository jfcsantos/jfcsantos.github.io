import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

import { projects, toolsDraft } from '@/content/data';
import { siteUrl } from '@/lib/seo';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
  const paths = [
    '/',
    '/work/',
    '/case-studies/',
    ...projects.filter((project) => !project.draft).map((project) => `/case-studies/${project.slug}/`),
    '/posts/',
    ...posts.map((post) => `/posts/${post.id}/`),
    ...(toolsDraft ? [] : ['/tools/']),
    '/contact/'
  ];
  const urls = paths
    .map(
      (path) =>
        `<url>\n<loc>${siteUrl}${path}</loc>\n<changefreq>monthly</changefreq>\n<priority>${path === '/' ? 1 : 0.7}</priority>\n</url>\n`
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
};
