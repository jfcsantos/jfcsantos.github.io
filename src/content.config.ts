import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '*.mdx' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    summary: z.string(),
    description: z.string(),
    order: z.number().int(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })),
    draft: z.boolean().default(false)
  })
});

export const collections = { posts };
