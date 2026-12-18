# Portfolio to-do

The redesign is live at https://joaofsantos.com/ (released 2026-12-17, commit `0dbd012`; the previous site was the
GitHub Pages build of `1ebd99f`). Copy and links live in `src/content/data.ts`, work history and case studies in
`src/content/work/*.mdx`; the rest is noted below with its file.

Pushing `master` to Forgejo deploys production (Workers Builds). To roll back: Cloudflare → Workers & Pages →
`joaofsantos` → Deployments → roll back to the previous version, or `git revert` the bad commit and push `master`.

## Facts to confirm

The site is public, so these are the claims still waiting for your confirmation. Fix the copy if any is wrong.

- [ ] Confirm the LinkedIn URL in `social` (`https://www.linkedin.com/in/jfcsantos`, copied from the old site; the CV
      uses the same one)
- [ ] Day One: confirm the AI-assisted development line on `/work/`, and which tools were used when (the role ended in
      April 2025)
- [ ] Carlsberg: confirm "hiring, mentoring and performance development" for the five engineers matches what you
      were responsible for. The promotion from Senior Frontend Engineer to Tech Lead has no date on the site (the CV
      says September 2020)
- [ ] Carlsberg: the release drawing on the home page says "Development → Vendor release → Deployment" before and
      "Development → CI/CD pipeline → Deployment" after. Confirm "Deployment" is the right last step, and that the
      vendors handled the release itself
- [ ] Bynder: confirm Frontend Chapter Lead was a promotion in 2018 (the site says so) and not concurrent with the
      Senior Frontend Engineer role
- [x] Maio Labs: TypeScript confirmed; the delivery environment was built by colleagues, so AWS and Terraform are off the entry
- [x] The live CV (`public/assets/jsantos-cv.pdf`) says "Senior Product Engineer" and has the right email, LinkedIn,
      portfolio URL and dates, and it gives Maio Labs no AWS, Terraform or retrieval-pipeline ownership
- [ ] CV and site differ in these places. None is a contradiction; update the CV if you want them to match:
  - Carlsberg: the CV leaves out managing five engineers and the ~50% cut in release time
  - Maio Labs: the CV covers the agent harness, tools and resolver, but not the frontend, backend and access control
    you built, nor the retrieval pipeline your colleagues built
  - The CV uses American spelling ("virtualized", "behavior"); the site uses British

## Decisions

- [ ] CV in search results: keep the PDF indexable for now. Once Google has indexed `/` and `/work/`, decide whether
      to add `X-Robots-Tag: noindex` for the PDF only (in `public/_headers`), so the HTML pages come first. Keep the
      PDF crawlable either way
- [x] Model training: allowed. `robots.txt` lets GPTBot, ClaudeBot, Google-Extended and Applebot-Extended in, as the
      old site did. Change it in `src/pages/robots.txt.ts`
- [x] `/contact/` is gone; `/contact` and `/contact/` redirect to `/#contact`. The site has two pages, `/` and `/work/`

## Go live

- [x] Merge `redesign/ride` into `master`
- [x] Workers Builds builds and deploys `master` as production
- [ ] Workers Builds: turn on builds for non-production branches with the preview command `npx wrangler preview`
      (optional; preview URLs already get `X-Robots-Tag: noindex` from `public/_headers`)
- [x] Custom domain `joaofsantos.com` on the Worker, declared in `wrangler.jsonc`; the iCloud MX and TXT records are intact
- [x] `www.joaofsantos.com`: proxied CNAME to `joaofsantos.com`, and a Redirect Rule (`https://www.*` → `https://${1}`,
      301, query string kept)
- [x] GitHub Pages: GitHub does not allow turning it off for a `<user>.github.io` repository. It has no workflow and
      `https://jfcsantos.github.io/` returns 404, so it publishes nothing
- [x] `https://joaofsantos.com/` answers from the Worker, not GitHub; `www` redirects in one hop; the live
      `sitemap.xml` matches the build
- [ ] Send a test email to hello@joaofsantos.com and check it arrives
- [ ] Optional: change the Redirect Rule to `*://www.*` → `https://${2}` so `http://www…` also redirects in one hop

### Checked on the live site on 2026-12-18

- [x] `/` and `/work/` return 200; the CV, `og.png`, `robots.txt`, `sitemap.xml`, `llms.txt` and the favicon return the
      right content types; unknown paths return 404
- [x] `/work` → `/work/`, `/contact` → `/#contact`, `/ride/` → `/`, `http://` → `https://`, no loops
- [x] Drafts are not public: `/posts/`, both posts, `/work/maio-labs/` and `/tools/` return 404; the sitemap and
      `llms.txt` list only `/` and `/work/`; no placeholders or development hostnames in the HTML
- [x] `robots.txt` is the site's own policy with no Cloudflare-managed section; it points to the production sitemap
- [x] The workers.dev preview sends `X-Robots-Tag: noindex`; production does not and its pages say `index, follow`
- [x] One title, description, canonical URL and H1 per page; project results are readable with JavaScript off
- [x] Structured data: 0 errors and 0 warnings in the Schema.org validator; both pages refer to `#person`
- [x] Lighthouse 12 (lab): 99–100 on performance and 100 on accessibility, best practices and SEO for both pages,
      mobile and desktop; mobile LCP 1.6–1.7 s, CLS ≤ 0.016
- [x] In a 390px browser: copy email, menu (focus and Escape), Calm mode (still bike, persists, does not move the page),
      reduced motion, `/work/` project links, back and forward, View CV in a new tab, Download CV, LinkedIn,
      Offline Rituals; no console errors or failed requests
- [x] The moon clears "Get in touch." at `/#contact`, and the menu leaves the headings readable
- [ ] Check the same on a real phone, signed out
- [ ] Cloudflare → Security → Bots: "Block AI bots" off; Security → Events: no blocks or challenges for Googlebot,
      Bingbot or the AI search crawlers. Do not add blanket firewall exceptions

## Launch day: search and sharing

A `google-site-verification` TXT record already exists on the domain, so a Search Console property may already be
verified.

- [ ] Google Search Console: open the `joaofsantos.com` property (or verify it), submit
      `https://joaofsantos.com/sitemap.xml`, and record the current performance numbers as a baseline
- [ ] URL Inspection for `/` and `/work/`: run the live test, check the rendered page, request indexing once each
- [ ] Bing Webmaster Tools: verify or import from Search Console, submit the sitemap, inspect both pages
- [ ] Google Rich Results Test on both pages. These types may show no rich result; that is expected
- [ ] LinkedIn Post Inspector: refresh `/` and `/work/`, check the image crop, name, headline and link
- [ ] PageSpeed Insights on both pages, mobile and desktop; save the reports. There is no real-visitor data yet
- [ ] Link to `https://joaofsantos.com` from LinkedIn and GitHub with the same name, role and Lisbon location; check
      the CV and email signature for old links

## After 7–14 days (from 2026-12-24)

- [ ] Google and Bing: indexing status, the canonical Google picked, crawl errors, sitemap processed. Look into
      exclusions before asking for another crawl
- [ ] Check whether the old "Front-end Engineer" CV or the old introduction still shows in results; if so, check the
      live file and cache first
- [ ] Search in Google, Bing and an AI assistant with web search, and note the date, the URL found and any factual
      errors: "João Santos Senior Product Engineer Lisbon", "Joao Santos Automattic Tumblr", "What did João Santos
      build at Maio Labs?", "What engineering teams has João Santos led?"

## After 28 days (from 2027-01-14)

- [ ] Compare impressions, clicks, queries and landing pages with the baseline; separate name searches from
      technical and recruiting searches
- [ ] Note AI referrals and recruiter messages, and which led to interviews
- [ ] Real-visitor Core Web Vitals if available (75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1)
- [ ] Fix factual errors, indexing failures and broken links first; leave the design alone unless something shows a
      usability problem
- [ ] Optional next post: how the rider follows a responsive road while respecting reduced motion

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
- [x] The social sharing image (`public/og.png`) matches the current introduction. Recapture it whenever the
      introduction changes
- [ ] Optional: swap the generic LinkedIn and GitHub icons in `src/components/Icon.astro` for the official marks

Put images under `public/images/` and set the path in the entry's frontmatter; the placeholder frame is replaced
automatically. `frame` picks the outline (`browser`, `tablet`, or `phones` for a before and after), `mark` adds one
coral outline around the part you built, and `bleed` runs the frame off the edge of its room. Each field is
described in `src/content.config.ts`.

## Case studies (drafts, left out of the production build)

Each case study is the body of a work entry in `src/content/work/`: an entry with body text gets its own page at
`/work/<entry>/`. Write whatever sections fit, using `<Section title="…">` and `<Metrics items={…} />`. A
"Try it" demo is optional: import a React component into the entry and add it with a `client:` directive, as in
`src/content/posts/load-balancing.mdx`. Removing `draft: true` publishes the page, adds its "View case study" links
on the home page and `/work/`, and adds it to the sitemap.

- [ ] Maio Labs: read it through, then remove `draft: true`
- [ ] Offline Rituals: add a "What I'd do differently" section, then remove `draft: true`
- [ ] Day One Journal, Tumblr, Carlsberg CRM: add the screenshots above, then remove `draft: true`
- [ ] Bynder: read the short case study through and confirm the screenshot wording ("current product tour, the Brand Guidelines page" and the landing pages caption), then remove `draft: true`. The captures come from Bynder's Storylane demo and show the current product, not the 2016-2019 UI; say so in the copy or swap the images

## Tech posts (drafts, left out of the production build)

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

For both: remove `draft: true` and give the post a `published` date when done (later an `updated` date). `/posts/`
appears once one post is published. More posts: add an `.mdx` file under `src/content/posts/`.

## Tools (draft, left out of the production build)

- [ ] Replace the four placeholder entries in `tools` with real side projects: name, one line, stack, link, source, screenshot
- [ ] Set `toolsDraft` to `false`

## Not built yet

- [ ] Search, and the assistant-style "ask what I know about" search. There is no search control on the site for now.
- [ ] Testimonials and a headshot were removed from the design. Add them back only if you want them.
- [ ] Recolouring the side icons per room so they can follow the scroll on the home page.

## Being found by Google, ChatGPT and Claude

In place: a static, fully rendered page for every route; a unique title, description and canonical URL per page;
Open Graph tags; `Person`, `WebSite`, `ProfilePage` and breadcrumb structured data; `sitemap.xml`; a `robots.txt`
that welcomes search and AI crawlers by name; `llms.txt` generated from the site's data; drafts left out of the
production build; and `npm run check:seo` to catch regressions. The search-console steps are under "Launch day"
above. Real, specific writing (the case studies and posts) is what gets a site cited; the technical setup only makes
it readable. None of this guarantees a ranking or a citation.

## Launch log

| Date | Finding or baseline | Action | Retest |
| --- | --- | --- | --- |
| 2026-12-17 | `joaofsantos.com` still served the old GitHub Pages site | Custom domain on the Worker, declared in `wrangler.jsonc` (`0dbd012`) | Worker answers, no GitHub header |
| 2026-12-18 | `https://www.joaofsantos.com/` returned 522 | Redirect Rule `https://www.*` → `https://${1}` | One 301 to the bare domain, query string kept |
| 2026-12-18 | GitHub refuses to turn Pages off for the `<user>.github.io` repository | Left as is: no workflow, github.io returns 404 | — |
| 2026-12-18 | Live site checks, Lighthouse and Schema.org validator | None needed | All passed |
