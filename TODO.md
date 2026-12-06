# To do before this redesign goes live

Everything in `[SQUARE BRACKETS]` on the site is a placeholder. Almost all of it lives in
`src/content/data.ts`; the rest is noted below with its file.

## Must fix before merging to `master`

The home page cannot be hidden from search engines. It no longer shows any placeholder text, only placeholder
screenshot frames, but its wording has not been confirmed with you.

- [ ] Check the wording:
  - [ ] Hero sentence and the "Software Engineer" label (`src/pages/index.astro`, `site.role`)
  - [ ] "What I do": the headline and the four areas (`services`)
  - [ ] The three project blurbs (`projects[].blurb`)
  - [ ] "Nine roles, seven companies, twelve years." (`src/pages/index.astro`)
  - [ ] The one-line descriptions under "Before that" (`earlierRoles`)
- [ ] Confirm the LinkedIn and GitHub URLs in `social` (copied from the old site)
- [ ] Confirm `public/assets/jsantos-cv.pdf` is the current resume
- [ ] Add at least the three project screenshots (see Images), so the home page does not launch with empty frames

## Go live (only after "Must fix before merging" is done)

The new site already runs on the Cloudflare Worker `joaofsantos` at
https://joaofsantos.jfs-csantos.workers.dev, built from `redesign/atlantic-rooms`. `joaofsantos.com` still serves
the old GitHub Pages site until these steps are done, in this order:

- [ ] Merge `redesign/atlantic-rooms` into `master`
- [ ] Cloudflare dashboard → Worker `joaofsantos` → Settings → Build: set the production branch to `master`, turn on
      builds for non-production branches with the preview command `npx wrangler preview`, then rebuild `master`
- [ ] Settings → Domains & Routes → Add → Custom domain `joaofsantos.com`, accepting the replacement of the existing
      DNS records. Leave the MX and TXT records alone: they carry email routing
- [ ] Rules → Redirect Rules: when the hostname equals `www.joaofsantos.com`, redirect with a 301 to
      `concat("https://joaofsantos.com", http.request.uri.path)`, keeping the query string
- [ ] Add `"routes": [{ "pattern": "joaofsantos.com", "custom_domain": true }]` to `wrangler.jsonc` on `master`
- [ ] Turn GitHub Pages off: `gh api -X DELETE repos/jfcsantos/jfcsantos.github.io/pages`
- [ ] Check: `https://joaofsantos.com/` no longer answers from GitHub (no `x-github-request-id` header),
      `https://www.joaofsantos.com/work/` redirects with a 301 to `https://joaofsantos.com/work/`, the live
      `sitemap.xml` matches the build, and a test email to the domain still arrives

## Images

- [ ] Day One Journal: desktop and phone screenshots (`projects[].image`, `mobileImage`)
- [ ] Tumblr: desktop and phone screenshots
- [ ] Carlsberg CRM: desktop and phone screenshots
- [ ] A social sharing image, 1200 × 630, then add an `og:image` tag in `src/layouts/Base.astro`
- [ ] Optional: swap the generic LinkedIn and GitHub icons in `src/components/Icon.astro` for the official marks

Put images under `public/images/` and set the path in `src/content/data.ts`; the placeholder frame is replaced automatically.

## Case studies (currently drafts, hidden from search)

For each of Day One Journal, Tumblr and Carlsberg CRM in `projects`:

- [ ] Team size and shape (`team`)
- [ ] The problem (`problem`)
- [ ] Constraints (`constraints`)
- [ ] What I did, three points (`did`)
- [ ] Outcome, three metrics (`outcome`)
- [ ] Hardest problem, as a paragraph (`hardest`)
- [ ] What I'd do differently (`differently`)
- [ ] The "Try it" interactive demo (`src/pages/case-studies/[slug].astro`)
- [ ] Remove `draft: true` when the page is complete

## Tech posts (currently drafts, hidden from search)

Load balancing (`src/content/posts/load-balancing.mdx`):

- [ ] Opening paragraph
- [ ] "Why balance load at all" text and the diagram
- [ ] Paragraph introducing the code snippet
- [ ] "When a server fails" and "Trade-offs" text
- [ ] The three takeaways
- [ ] Reading time, last reviewed, level

The design system behind this site (`src/content/posts/design-system.mdx`):

- [ ] Opening paragraph
- [ ] Reading time, last reviewed

For both: remove `draft: true` from the post's frontmatter when done. More posts: add an `.mdx` file under `src/content/posts/`.

## Tools (currently a draft, hidden from search)

- [ ] Replace the four placeholder entries in `tools` with real side projects: name, one line, stack, link, source, screenshot
- [ ] Set `toolsDraft` to `false`

## Not built yet

- [ ] Search, and the assistant-style "ask what I know about" search. There is no search control on the site for now.
- [ ] Testimonials and a headshot were removed from the design. Add them back only if you want them.
- [ ] Recolouring the side icons per room so they can follow the scroll on the home page.

## Being found by Google, ChatGPT and Claude

Already in place: a static, fully rendered page for every route; a unique title, description and canonical URL
per page; Open Graph tags; `Person`, `WebSite`, `TechArticle` and breadcrumb structured data; `sitemap.xml`;
a `robots.txt` that welcomes search and AI crawlers by name; and `llms.txt`.

Still to do, and only you can do these:

- [ ] Verify the site in Google Search Console and submit `https://joaofsantos.com/sitemap.xml`
- [ ] Do the same in Bing Webmaster Tools
- [ ] Link to `https://joaofsantos.com` from your LinkedIn and GitHub profiles, using the same name everywhere
- [ ] Publish the case studies and posts. Real, specific writing is what gets a site cited; the technical setup only makes it readable.
- [ ] When a post is published, add `datePublished` and `dateModified` to `articleSchema` in `src/lib/seo.ts`
- [ ] Keep `public/llms.txt` in step with the pages that exist

None of this guarantees a ranking or a citation. It removes the technical reasons you would be left out.
