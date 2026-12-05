import type { MetadataRoute } from 'next';

import { siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

// Search and AI assistants are all welcome. The AI crawlers are named so that
// the intent is explicit: this site wants to be found and cited by them.
const aiCrawlers = [
  'OAI-SearchBot', // ChatGPT search results
  'ChatGPT-User', // pages fetched when a ChatGPT user asks
  'GPTBot', // OpenAI model training
  'Claude-SearchBot', // Claude search results
  'Claude-User', // pages fetched when a Claude user asks
  'ClaudeBot', // Anthropic model training
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended'
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: aiCrawlers, allow: '/' }
    ],
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
