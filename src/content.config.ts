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

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM');

/** A position or a size on a picture, as a percentage of that picture. */
const percent = z.number().min(0).max(100);

// One entry per role or project. Every entry is a row on /work/; an entry with body text also gets
// its own page at /work/<id>/. `featured` entries get a full room on the home page.
const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '*.mdx' }),
  schema: z
    .object({
      company: z.string(),
      companyUrl: z.url().optional(),
      title: z.string(),
      start: month,
      /** Leave out while the role is ongoing. */
      end: month.optional(),
      categories: z.array(z.string()),
      introHtml: z.string(),
      /** One line: the "Before that" row on the home page and the header of the entry's own page. */
      summary: z.string(),
      /** Headline for the home room and the entry's page. Defaults to `company`. */
      name: z.string().optional(),
      blurb: z.string().optional(),
      stack: z.string().optional(),
      team: z.string().optional(),
      theme: z.enum(['navy', 'coral', 'blue']).default('navy'),
      /** Path under /public, e.g. '/images/day-one.webp'. Leave out to show the placeholder frame. */
      image: z.string().optional(),
      mobileImage: z.string().optional(),
      /** Show a phone over the frame's corner on the home page. Turn off when there is no mobile capture. */
      phone: z.boolean().default(true),
      /**
       * The outline drawn around `image`: a browser window or a tablet, each with `mobileImage` in a phone over
       * its corner, or `phones`, which puts `beforeImage` and `image` side by side as before and after.
       */
      frame: z.enum(['browser', 'tablet', 'phones']).default('browser'),
      beforeImage: z.string().optional(),
      /** Which part of `image` stays in view when the frame crops it. */
      focus: z.enum(['top', 'center']).default('top'),
      /** Home page only: the frame moves to the right of its room and runs off the edge. */
      bleed: z.boolean().default(false),
      /** One coral outline on a picture, around the part I built. `place` says where its label goes. */
      mark: z
        .object({
          label: z.string(),
          on: z.enum(['image', 'mobileImage', 'beforeImage']).default('image'),
          place: z.enum(['above', 'below', 'inside']).default('above'),
          x: percent,
          y: percent,
          width: percent,
          height: percent
        })
        .optional(),
      /** A diagram drawn in place of the picture: things tried in order, the last one in coral. */
      steps: z
        .object({
          title: z.string(),
          items: z.array(z.string()).min(2),
          note: z.string().optional()
        })
        .optional(),
      featured: z.boolean().default(false),
      /** Draft pages are built but hidden from search engines and the sitemap. */
      draft: z.boolean().default(false)
    })
    .refine((entry) => !entry.featured || (entry.blurb && entry.stack), {
      message: 'Featured entries need a blurb and a stack for their home-page room'
    })
    .refine((entry) => !entry.mark || entry[entry.mark.on], {
      message: 'A mark needs the picture named in its `on`'
    })
});

export const collections = { posts, work };
