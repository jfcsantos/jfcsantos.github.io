# To do before this redesign goes live

Everything in `[SQUARE BRACKETS]` on the site is a placeholder. Copy and links live in `src/content/data.ts`, work
history and case studies in `src/content/work/*.mdx`; the rest is noted below with its file.

## Must fix before merging to `master`

The home page cannot be hidden from search engines. Its introduction, project copy, "A little more about me" and
"Get in touch." are your approved wording (`src/pages/index.astro`, the `blurb` and `highlights` of each entry in
`selectedWork`, and `about` and `contact` in `src/content/data.ts`).

- [ ] Confirm the LinkedIn URL in `social` (copied from the old site)
- [ ] Confirm `public/assets/jsantos-cv.pdf` is the current CV and says the same as the site. The site no longer says "principal
      contributor" (Maio Labs), "1:1s, hiring and firing" (Carlsberg), the web DAU growth (Day One) or names Cursor,
      Claude Code and GitHub Codex (Day One)
- [ ] Day One: confirm the AI-assisted development line on `/work/`, and which tools were used when (the role ended in
      April 2025)
- [ ] Carlsberg: confirm "hiring, mentoring and performance development" for the five engineers matches what you
      were responsible for. The promotion from Senior Frontend Engineer to Tech Lead has no date on the site
- [ ] Carlsberg: the release drawing on the home page says "Development → Vendor release → Deployment" before and
      "Development → CI/CD pipeline → Deployment" after. Confirm "Deployment" is the right last step, and that the
      vendors handled the release itself
- [ ] Bynder: confirm Frontend Chapter Lead was a promotion in 2018 (the site says so) and not concurrent with the
      Senior Frontend Engineer role
- [x] Maio Labs: TypeScript confirmed; the delivery environment was built by colleagues, so AWS and Terraform are off the entry
- [ ] Case studies: nothing links to them while they are `draft: true`. Finish them one at a time; removing
      `draft: true` from an entry brings back its "View case study" links on the home page and `/work/` and adds it
      to the sitemap

## Go live (only after "Must fix before merging" is done)

The new site already runs on the Cloudflare Worker `joaofsantos` at
https://joaofsantos.jfs-csantos.workers.dev. `joaofsantos.com` still serves
the old GitHub Pages site until these steps are done, in this order:

- [x] Merge `redesign/ride` into `master`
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

- [ ] Day One Journal: the room shows your web capture of the Daily journal with the mock entries and
      `dayone-journal-phone.webp` on the phone (`image`, `mobileImage` in `src/content/work/day-one-journal.mdx`).
      The phone picture is the Today view with the Illustrations journal, not the same entry; swap it if you want
      the same entry open on both
- [ ] Tumblr: the room shows your login-wall captures on desktop and phone; the case study adds the username step and the tag picker. Swap the phone picture
      for your own capture if you have one (`mobileImage` in `src/content/work/tumblr.mdx`)
- [ ] Carlsberg CRM: the map on an iPad and one screen on an iPhone (`image`, `mobileImage` in
      `src/content/work/carlsberg-crm.mdx`; its room already draws a tablet). Nothing from the client's data may show.
      Use captures of the version you built, or get written permission and add a credit line for any designer's
      pictures: the ones tried so far (tmota.design, 2022 to 2023) postdate your time there, and roberto-viana.com
      shows a different design
- [ ] Carlsberg CRM: the "around 2,500 user licences by 2023" and "no signal in cellars" lines in the problem section
      come from tmota.design and roberto-viana.com. Check them with someone who was there, and get a market count
      before adding one (the two pages say "more than seven" and "13")
- [ ] Offline Rituals: swap the phone picture for the ritual text message or the journal (`mobileImage` in
      `src/content/work/offline-rituals.mdx`). For now it shows the public home page
- [ ] The social sharing image (`public/og.png`) is a capture of the home page's introduction. Recapture it if the
      introduction changes
- [ ] Optional: swap the generic LinkedIn and GitHub icons in `src/components/Icon.astro` for the official marks

Put images under `public/images/` and set the path in the entry's frontmatter; the placeholder frame is replaced
automatically. `frame` picks the outline (`browser`, `tablet`, or `phones` for a before and after), `mark` adds one
coral outline around the part you built, and `bleed` runs the frame off the edge of its room. Each field is
described in `src/content.config.ts`.

## Case studies (currently drafts, hidden from search)

Each case study is the body of a work entry in `src/content/work/`: an entry with body text gets its own page at
`/work/<entry>/`. Write whatever sections fit, using `<Section title="…">` and `<Metrics items={…} />`. A
"Try it" demo is optional: import a React component into the entry and add it with a `client:` directive, as in
`src/content/posts/load-balancing.mdx`.

- [ ] Maio Labs: read it through, then remove `draft: true`
- [ ] Offline Rituals: add a "What I'd do differently" section, then remove `draft: true`
- [ ] Day One Journal, Tumblr, Carlsberg CRM: add the screenshots above, then remove `draft: true`
- [ ] Bynder: read the short case study through and confirm the screenshot wording ("current product tour, the Brand Guidelines page" and the landing pages caption), then remove `draft: true`. The captures come from Bynder's Storylane demo and show the current product, not the 2016-2019 UI; say so in the copy or swap the images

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
a `robots.txt` that welcomes search and AI crawlers by name; `llms.txt` generated from the site's data; drafts left
out of the production build; and `npm run check:seo` to catch regressions.

Still to do, and only you can do these:

- [ ] Verify the site in Google Search Console and submit `https://joaofsantos.com/sitemap.xml`
- [ ] Do the same in Bing Webmaster Tools
- [ ] Link to `https://joaofsantos.com` from your LinkedIn and GitHub profiles, using the same name everywhere
- [ ] Publish the case studies and posts. Real, specific writing is what gets a site cited; the technical setup only makes it readable.
- [ ] When a post is published, give it `published` (and later `updated`) dates in its frontmatter

None of this guarantees a ranking or a citation. It removes the technical reasons you would be left out.
