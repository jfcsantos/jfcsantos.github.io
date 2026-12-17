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
    /** First published and last meaningfully changed, as YYYY-MM-DD: used in structured data and the sitemap only. */
    published: z.iso.date().optional(),
    updated: z.iso.date().optional(),
    draft: z.boolean().default(false)
  })
});

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM');

/** A position or a size on a picture, as a percentage of that picture. */
const percent = z.number().min(0).max(100);

// One entry per role or project. Every entry is a row on /work/; an entry with body text also gets
// its own page at /work/<id>/. The entries shown on the home page, and their order, are `selectedWork` in
// src/content/data.ts.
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
      /** The technology line on /work/: four to seven names, fewer for older roles, no more than the description needs. */
      categories: z.array(z.string()),
      /** The role title on /work/. Defaults to `title`, which the case-study page uses as its "Role" fact. */
      position: z.string().optional(),
      /** A role held earlier at the same employer, shown as "Previously ...". Never given dates the source lacks. */
      previously: z.string().optional(),
      /** When `position` was held, if shorter than the employment: "2018 – Feb 2019". Shown under the role title. */
      positionDates: z.string().optional(),
      /** What kind of engagement it was, where not a plain job: "Contract", "Independent product". */
      employment: z.string().optional(),
      /** The name in "View ... project", the link from /work/ to this entry's section on the home page. */
      projectName: z.string().optional(),
      /** Short earlier roles, listed compactly under "Earlier experience" on /work/. */
      earlier: z.boolean().default(false),
      introHtml: z.string(),
      /** One line: the header of the entry's own page, its search description and the "Next case study" band. */
      summary: z.string(),
      /** Headline on the home page and the entry's page. Defaults to `company`. */
      name: z.string().optional(),
      /** The small line above the headline on the home page. Defaults to `company`; hidden when it repeats the headline. */
      label: z.string().optional(),
      /** A short subtitle for the entry's page, used in its title: "Knowing when to use AI". */
      tagline: z.string().optional(),
      /** The home-page description: one string per paragraph, kept short; results go in `highlights`. */
      blurb: z.array(z.string()).optional(),
      /** One quieter line after the description, for scope or maturity: "The platform reached client testing." */
      detail: z.string().optional(),
      /** A live product to visit, linked from the home page. */
      productUrl: z.url().optional(),
      /**
       * Results to see without reading, under the home-page description: a `value` ("~5%") shown large with its
       * `label` ("more daily active users"), or a `label` alone as a quieter line. "~" is read out as "roughly".
       */
      highlights: z.array(z.object({ value: z.string().optional(), label: z.string() })).optional(),
      /** Three or four technologies or techniques, shown as small labels under the home-page description. */
      tags: z.array(z.string()).max(4).optional(),
      /** A short label over the home-page screenshot when it shows one part of the project: "Login-wall experiment". */
      imageLabel: z.string().optional(),
      /**
       * How the home page composes the picture: `shot`, the screenshot leads with the project's drawing as an inset;
       * `note`, the drawing leads with the screenshot (if any) behind it as context; `diagram`, `steps` alone.
       */
      visual: z.enum(['shot', 'note', 'diagram']).default('shot'),
      stack: z.string().optional(),
      team: z.string().optional(),
      theme: z.enum(['navy', 'coral', 'blue']).default('navy'),
      /** Path under /public, e.g. '/images/day-one.webp'. Leave out to show the placeholder frame. */
      image: z.string().optional(),
      /** What `image` shows, for screen readers and search. */
      imageAlt: z.string().optional(),
      mobileImage: z.string().optional(),
      /** Show a phone over the frame's corner. Turn off when there is no mobile capture. */
      phone: z.boolean().default(true),
      /**
       * The outline drawn around `image`: a browser window or a tablet, each with `mobileImage` in a phone over
       * its corner, or `phones`, which puts `beforeImage` and `image` side by side as before and after.
       */
      frame: z.enum(['browser', 'tablet', 'phones']).default('browser'),
      beforeImage: z.string().optional(),
      /** Which part of `image` stays in view when the frame crops it. */
      focus: z.enum(['top', 'center']).default('top'),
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
      /**
       * A routing diagram drawn in place of the picture: one `request` tried against each stage in order. The first
       * stage that `hit`s resolves it, so every stage before it must `miss` and every stage after it is `skipped`.
       */
      steps: z
        .object({
          title: z.string(),
          request: z.string(),
          items: z
            .array(z.object({ label: z.string(), outcome: z.enum(['miss', 'hit', 'skipped']), result: z.string() }))
            .min(2),
          /** A short, bold line under the diagram. */
          caption: z.string().optional()
        })
        .refine(
          ({ items }) => {
            const hit = items.findIndex((item) => item.outcome === 'hit');
            return hit >= 0 && items.every((item, index) => item.outcome === (index < hit ? 'miss' : index === hit ? 'hit' : 'skipped'));
          },
          { message: 'Stages before the first hit must miss, the hit must be unique and later stages skipped' }
        )
        .optional(),
      /** Draft pages are built but hidden from search engines and the sitemap. */
      draft: z.boolean().default(false)
    })
    .refine((entry) => !entry.mark || entry[entry.mark.on], {
      message: 'A mark needs the picture named in its `on`'
    })
});

export const collections = { posts, work };
