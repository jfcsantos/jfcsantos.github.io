import type { APIRoute } from 'astro';

import { absolute } from '@/lib/seo';

/*
 * Everyone may crawl everything: search engines, AI search and the fetchers that read a page when someone asks an
 * assistant about it. The AI crawlers are named only to make that intent explicit; `*` already covers them, and
 * Googlebot, Bingbot and Applebot too.
 *
 * The training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) are allowed by the site owner's
 * choice. Remove a name, and add `Disallow: /` under it, to opt that company's model training out.
 */
const crawlers = {
  search: ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'],
  userRequested: ['ChatGPT-User', 'Claude-User', 'Perplexity-User'],
  training: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended']
};

const group = (names: string[]) => `${names.map((name) => `User-agent: ${name}`).join('\n')}\nAllow: /\n`;

export const GET: APIRoute = () =>
  new Response(
    [
      'User-agent: *\nAllow: /\n',
      '# AI search',
      group(crawlers.search),
      '# Fetched when a person asks an assistant',
      group(crawlers.userRequested),
      '# Model training (allowed by choice)',
      group(crawlers.training),
      `Sitemap: ${absolute('/sitemap.xml')}\n`
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
