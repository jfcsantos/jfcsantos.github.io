import { getCollection, type CollectionEntry } from 'astro:content';

import { toolsDraft } from '@/content/data';

/**
 * Drafts (posts, case studies and the Tools page while `toolsDraft` is on) are built only by `npm run dev`, for writing
 * them. A production build, which is what every Workers Builds deploy and preview runs, leaves them out entirely: no
 * page, no link, no sitemap entry. `noindex` alone is not privacy.
 */
export const showDrafts = import.meta.env.DEV;

/** Posts that are built: the published ones, plus drafts in development. Ordered as on the posts list. */
export async function getPosts(): Promise<CollectionEntry<'posts'>[]> {
  return (await getCollection('posts', ({ data }) => showDrafts || !data.draft)).sort((a, b) => a.data.order - b.data.order);
}

/** Whether the Tools page is built. */
export const buildTools = showDrafts || !toolsDraft;
