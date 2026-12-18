# Repository Guidelines

## Project Structure & Module Organization
The site runs on Astro and is built as static HTML, served by the Cloudflare Worker `joaofsantos` (static assets only, deployed by Workers Builds; see `wrangler.jsonc`). The home page (`src/pages/index.astro`) is the Ride: one road from the introduction, past the selected work, "More about my experience" and "A little more about me", to "Get in touch.", under a sky that turns from day to night, ridden by a cyclist as you scroll. The selected work is curated, not chronological: no dates or years on the home page, only company and project names. Inner pages are the work history (`src/pages/work/index.astro`) with a case-study page for each work entry that has body text (`src/pages/work/[slug].astro`), tech posts (`src/pages/posts/`, rendered from the MDX files in `src/content/posts/`), tools (`src/pages/[tools].astro`). The site's public pages are `/` and `/work/`; posts, case studies and tools are drafts, built only in development. The old `/ride/` URL redirects to `/`, and the old `/contact/` page to the home page's contact section (`public/_redirects`). `src/scripts/ride/road.ts` lays out the road and moves the 2D cyclist; where WebGL works and reduced motion is off, it lazily loads `src/scripts/ride/bike3d.ts` (Three.js) and the 3D bike and rider in `public/models/rider.glb` take over, turning round to ride back when the page is scrolled up. The discs on the road ride the bike to their project; each project's drawing is in `src/components/ride/MarginNote.astro` and the faint roadside line drawings in `src/components/ride/Scenery.astro`; the menu's Calm mode switch (also on under system reduced motion) parks the page still. The document head, metadata and site-wide structured data live in `src/layouts/Base.astro`; `src/layouts/Post.astro` frames a post; `src/lib/seo.ts` holds the production origin, the indexable pages' titles and descriptions, and the one JSON-LD graph every page shares (one `Person`, one `WebSite`); `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts` and `src/pages/llms.txt.ts` generate the crawler files from the same data; `public/_headers` keeps `*.workers.dev` copies out of search results. Shared UI is in `src/components/` (menu, side rail, screenshot frame, page header and footer, case-study `Section` and `Metrics`). Copy, links and placeholders live in `src/content/data.ts`, work entries in `src/content/work/*.mdx`, posts in `src/content/posts/*.mdx` (schemas in `src/content.config.ts`); SEO helpers live in `src/lib/seo.ts`, work-entry helpers in `src/lib/work.ts`. Static assets belong in `public/`. `TODO.md` lists every placeholder still to be filled.

## Build, Test, and Development Commands
- `npm install` — Install dependencies for Astro, React, and TypeScript.
- `npm run dev` — Launch the Astro dev server at `http://localhost:4321`.
- `npm run check` — Type-check `.astro`, `.ts` and `.mdx` files with `astro check`.
- `npm run check:seo` — After `npm run build`: checks `dist/` for missing or duplicate titles and descriptions, wrong canonicals, accidental `noindex`, invalid JSON-LD, broken internal links and fragments, drafts or development hosts in the output, sitemap entries that are not indexable pages, robots.txt and the share image.
- `npm run build` — Build the static site into `dist/`.
- `npm run preview` — Serve `dist/` through `wrangler dev` on port 1337, the same way the Worker serves it.
There is deliberately no deploy script: the Worker lives in a different Cloudflare account from the local `wrangler` login, and Workers Builds deploys it from GitHub.

## Coding Style & Naming Conventions
Use TypeScript throughout `src/`. Components are `.astro` files rendered at build time; React is only for interactive islands such as `RoundRobinDemo`, hydrated with a `client:` directive. Styling lives in `src/styles/globals.css` and is driven by a few custom properties at the top of the file: six colours (sea, navy, coral, blue, paper, mist), one typeface (Space Grotesk, self-hosted), one page gutter and one corner radius. The system is documented, with live examples, in the design system post (`src/content/posts/design-system.mdx`); update that post when a token or component changes. `Menu` and the home page's road use small scripts and `RoundRobinDemo` is the only React island; every page must still read correctly without JavaScript. Keep filenames short and descriptive (`index.astro`, `work.astro`, `TopBand.astro`).

## Testing Guidelines
There is no automated suite yet, so rely on manual walkthroughs. Confirm the landing view fills the viewport, scales from mobile to desktop, and all action links open the correct destinations. When editing `src/content/data.ts`, verify the build still succeeds and every link resolves (email, PDF, external profiles). Run `npm run check` to catch unused imports or type mismatches.

## Commit & Pull Request Guidelines
Continue using concise, imperative commit subjects (e.g., `Adjust landing spacing`, `Update contact link`) with extra context in the body when helpful. Pull requests should outline the change, include device/browser checks, and attach screenshots or recordings because visual tweaks dominate this project. Link to any related issues and flag follow-up tasks.

## Content & Asset Updates
Update copy, menu links and tools in `src/content/data.ts`, and posts in `src/content/posts/`. Work history and case studies are one collection, `src/content/work/`, with one MDX file per role or project: every entry is a row on `/work/`; an entry with body text also gets a case-study page at `/work/<file name>/`; `selectedWork` in `src/content/data.ts` picks the entries on the home page and their order, and each of those needs a `blurb` (one string per paragraph); the last two of the selected projects are ridden after dark and the one before them at sunset (`nightFrom` in `src/pages/index.astro` and `src/scripts/ride/road.ts`). `label` replaces the company above the headline, `highlights` shows results as large figures, `visual` picks how the screenshot and the project's drawing (`src/components/ride/MarginNote.astro`) are composed, `tagline` is the case study's subtitle and page title, and `productUrl` adds a "Visit product" link. A case study is linked from the home page and `/work/` only once its entry drops `draft: true`; drafts (case studies, posts, and the Tools page while `toolsDraft` is on) are built only by `npm run dev`, and a production build leaves them out entirely (`src/lib/drafts.ts`). The posts list is built once one post is published. A post's optional `published` and `updated` dates (`YYYY-MM-DD`) feed its structured data and the sitemap. Dates are `start` and `end` as `YYYY-MM`; every date label on the site is derived from them. An entry's picture is drawn by `ScreenshotSlot`: `frame` picks the outline (`browser`, `tablet`, or `phones` for a before and after), `mark` adds one coral outline, `imageAlt` describes the picture, and `steps` draws a routing diagram (`src/components/RouteDiagram.astro`) instead of a picture: one request, the stages tried in order, the first that hits resolves it. `detail` adds a quieter line after the description. Entries marked `draft: true` are built but kept out of search results and the sitemap until their placeholders are filled. Store downloadable assets in `public/assets/` and reuse filenames to avoid breaking bookmarks. If you add imagery, place it under `public/images/` and optimise file sizes to keep load times sharp. A home page screenshot can have smaller copies next to it, `<name>-640.webp` and `<name>-1200.webp` (e.g. `cwebp -q 82 -resize 1200 0`); `imageSrcset` in `src/lib/work.ts` offers whichever exist, so phones and laptops fetch a picture the size it is shown.

## Redesign Handoff (branch `redesign/atlantic-rooms`)

Superseded on branch `redesign/ride`: the rooms home page below was replaced by the Ride, and `redesign/atlantic-rooms` is kept unchanged as an archive. The brand rules still apply.

This section records the redesign work so a coding session can pick it up. Delete it once the branch is merged and the notes are stale.

### State of the branch
- Several commits on top of `master`, pushed, **not merged**, no pull request yet. The live site still deploys from `master` (GitHub Pages), so it is unchanged.
- The site moved from Next 14 to Astro 7 for hosting on Cloudflare Workers. Head tags, JSON-LD, `sitemap.xml` and `robots.txt` match the Next build; the menu is now a native `<dialog>`.
- `npm run check` and `npm run build` pass. Room stacking while scrolling, keyboard use of the menu and the round-robin demo were checked in a headless browser.
- The Worker `joaofsantos` is live at https://joaofsantos.jfs-csantos.workers.dev, built by Workers Builds from this branch. The go-live steps (merge, custom domain, `www` redirect, turning GitHub Pages off) are listed in `TODO.md`.
- Case studies were folded into the work history: one `work` collection replaces `projects`, `earlierRoles`, `portfolio.json` and the `/case-studies/` pages.

### What was built
- **Home (`src/pages/index.astro`)**: full-screen "rooms" inside `RoomStack`: the hero sentence, What I do, one room per featured work entry (six today), Before that, three doors to the other sections, and Say hello. Project rooms show only dates, name, one paragraph, the stack and a link; the detail lives in the case study.
- **Navigation**: there is no header bar. The hero sentence contains three links (work, posts, tools); `Menu` is a small fixed disc that opens a full-screen overlay; `SideRail` puts bare contact icons on the left edge of each page's first screen.
- **Inner pages**: `/work/` and `/work/[slug]/` (generated from `src/content/work/`), `/posts/`, `/posts/load-balancing/` (with `RoundRobinDemo`), `/posts/design-system/`, `/tools/`, `/contact/` and the 404 restyled.
- **SEO**: per-page titles, descriptions and canonicals via the props of `src/layouts/Base.astro`; `Person`, `WebSite`, `TechArticle` and breadcrumb JSON-LD; `src/pages/sitemap.xml.ts`; `src/pages/robots.txt.ts` naming search and AI crawlers (OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot and others); `public/llms.txt`.
- **Drafts**: anything with `draft: true` in its frontmatter (all five case studies, both posts), and the Tools page (`toolsDraft` in `src/content/data.ts`), is built but served `noindex` and left out of the sitemap. The home page cannot be hidden this way; it has no placeholder text left, only placeholder screenshot frames.
- **`TODO.md`**: every placeholder and missing section, grouped by page, with the field or file to edit.

### Design decisions already made (do not reopen without asking)
- **Direction**: "Rooms", Atlantic palette, image-led project rooms. Earlier directions were rejected as derivative of existing styles (including the old Gumroad-like look), so avoid drifting back to bento tiles, hard shadows or yellow and black.
- **Single-page scroll, minimal clicks** on the home page. Deep content lives on its own pages.
- **Hero**: one sentence with the links in it, role label "Senior Product Engineer", the footnote `*psst, Links are in the sentence` bottom right in small type. No email button, no tech-stack line, no photo.
- **Removed on purpose**: testimonials, headshot, the header link bar, the visible search field.
- **Side icons**: bare line icons with a thin rule and a rotated year, like lauren-waller.com. They sit in the first screen only; they do not follow the scroll.
- **Menu button**: an unlabelled white disc with two lines. It follows the scroll.
- **Search**: deliberately absent for now. An assistant-style "ask what I know about" search is planned for later and should answer only from the site's own content.
- **Posts are undated** ("Last reviewed" instead of a publish date) so gaps between posts do not show.
- **Icons**: LinkedIn and GitHub use generic icons, not the official marks. Swapping them is an open item in `TODO.md`.

### Brand rules (from the latest design review)
- **Name**: "João Santos" in bold Space Grotesk is the logo. No separate mark, never all capitals.
- **Colour**: sea `#BFE8DC`, navy `#0B2B3A`, coral `#FF7F6B`, blue `#2456D6`, paper `#FFFFFF`, mist `#EEF4F3`. Text is always navy or white. Coral is the only accent.
- **Links and buttons, four kinds only**:
  1. Primary: the coral email pill, once per page, only for email.
  2. Go deeper: bold text with an arrow icon, for moving to another page. Cards that link show the arrow alone.
  3. In a sentence: a coral underline on the linked words.
  4. Utility: bare contact icons and the menu disc.
- **Voice**: first person, plain words, specific claims ("I shipped…", not "a passionate engineer leveraging…").

### Design source
The design canvas is at https://claude.ai/artifact/DNHugWh9YpSjg9dWrVfx2j. The frames that matter are "Main page · Atlantic, image-led", "Main page · phone" and "Brand guide". The home page, the four link kinds and the design system post in this branch match those frames.

Known differences between canvas and code, all deliberate:
- The canvas case study, post and tools frames still show the older outlined and navy pill links; the code uses the "go deeper" text link with an arrow.
- The Menu overlay in code has no Search link, since search is not built.
- Controls inside demos ("Send a request", "Reset") stay as pills. They are buttons, not links.

### Next steps after that
1. Work through `TODO.md`, starting with "Must fix before merging".
2. Add real screenshots under `public/images/` and set `image` / `mobileImage` in the work entries.
3. Finish the case studies and posts, then remove their `draft` flags.
4. Replace the placeholder entries in `tools`.
5. Open a pull request with desktop and phone screenshots, per the guidelines above.
