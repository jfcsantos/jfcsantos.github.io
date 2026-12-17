import type { APIRoute } from 'astro';

import { toolsDraft } from '@/content/data';
import { getPosts } from '@/lib/drafts';
import { absolute } from '@/lib/seo';
import { getWork, isPublished, workPath } from '@/lib/work';

/**
 * Every published, indexable page, at its canonical URL. `lastmod` only where the content records a real date (a post's
 * `updated` or `published`); the build date would say every page changed on every deploy.
 */
export const GET: APIRoute = async () => {
  const posts = (await getPosts()).filter(({ data }) => !data.draft);
  const urls: { path: string; lastmod?: string }[] = [
    { path: '/' },
    { path: '/work/' },
    ...(await getWork()).filter(isPublished).map((entry) => ({ path: workPath(entry) })),
    ...(posts.length ? [{ path: '/posts/' }] : []),
    ...posts.map(({ id, data }) => ({ path: `/posts/${id}/`, lastmod: data.updated ?? data.published })),
    ...(toolsDraft ? [] : [{ path: '/tools/' }])
  ];
  const body = urls
    .map(({ path, lastmod }) => `<url><loc>${absolute(path)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
