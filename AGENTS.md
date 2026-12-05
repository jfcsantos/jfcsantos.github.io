# Repository Guidelines

## Project Structure & Module Organization
The site runs on Next.js with the App Router and is exported as static HTML. The home page (`app/page.tsx`) is a single scroll of full-screen "rooms". Inner pages are the full work history (`app/work`), case studies (`app/case-studies`, one page per entry in `projects`), tech posts (`app/posts`, one folder per post), tools (`app/tools`) and contact (`app/contact`). Layout, default metadata and site-wide structured data live in `app/layout.tsx`; `app/robots.ts` and `app/sitemap.ts` generate the crawler files. Shared UI is in `components/` (menu, side rail, screenshot frame, page header and footer, post shell). All copy, links and placeholders live in `content/data.ts`; SEO helpers live in `lib/seo.ts`. Static assets belong in `public/`. `TODO.md` lists every placeholder still to be filled.

## Build, Test, and Development Commands
- `npm install` — Install dependencies for Next.js, React, and TypeScript.
- `npm run dev` — Launch the local dev server at `http://localhost:3000` with fast refresh.
- `npm run build` — Create the static export in `out/` (configured via `output: 'export'`).
- `npm run lint` — Run `next lint` using the Next.js ESLint config.
Before pushing changes, run `npm run build` and open the generated `out/index.html` (or serve the folder with `npx serve out`) to ensure the exported version works for GitHub Pages.

## Coding Style & Naming Conventions
Use TypeScript throughout `app/`, `components/`, and `content/`. Components stay minimal—prefer server components and inline logic over complex state. Styling lives in `app/globals.css` and is driven by a few custom properties at the top of the file: six colours (sea, navy, coral, blue, paper, mist), one typeface (Space Grotesk, self-hosted), one page gutter and one corner radius. The system is documented, with live examples, in the design system post (`app/posts/design-system`); update that post when a token or component changes. Only client components (`Menu`, `RoomStack`, `RoundRobinDemo`) use state; every page must still read correctly without JavaScript. Keep filenames short and descriptive (`page.tsx`, `work/page.tsx`, `SiteHeader.tsx`).

## Testing Guidelines
There is no automated suite yet, so rely on manual walkthroughs. Confirm the landing view fills the viewport, scales from mobile to desktop, and all action links open the correct destinations. When editing `content/data.ts`, verify the build still succeeds and every link resolves (email, PDF, external profiles). Run `npm run lint` to catch unused imports or type mismatches.

## Commit & Pull Request Guidelines
Continue using concise, imperative commit subjects (e.g., `Adjust landing spacing`, `Update contact link`) with extra context in the body when helpful. Pull requests should outline the change, include device/browser checks, and attach screenshots or recordings because visual tweaks dominate this project. Link to any related issues and flag follow-up tasks.

## Content & Asset Updates
Update copy, menu links, projects, posts and tools in `content/data.ts`. Entries marked `draft: true` are built but kept out of search results and the sitemap until their placeholders are filled. Work history pulls from `public/assets/portfolio.json`; keep the structure intact (`introText`, `itemDetails`) so the experience cards can be generated automatically. Store downloadable assets in `public/assets/` and reuse filenames to avoid breaking bookmarks. If you add imagery, place it under `public/images/` and optimise file sizes to keep load times sharp.

## Redesign Handoff (branch `redesign/atlantic-rooms`)

This section records the redesign work so a coding session can pick it up. Delete it once the branch is merged and the notes are stale.

### State of the branch
- One commit on top of `master`, pushed, **not merged**, no pull request yet. The live site deploys only from `master`, so it is unchanged.
- `npm run build` passes. Six pages were screenshotted at 1440px and 390px wide, plus the open menu, with no console errors.
- Not tested: the room stacking while actually scrolling, keyboard use of the menu, and `npm run lint` (there is no ESLint config in the repo, so it prompts interactively; the lint step inside `next build` passes).
- GitHub reports 79 known vulnerabilities in existing dependencies on `master` (Next 14.2.x era). Not addressed here.

### What was built
- **Home (`app/page.tsx`)**: seven full-screen "rooms" inside `RoomStack`: the hero sentence, What I do, three project rooms (Day One Journal, Tumblr, Carlsberg CRM), Before that, three doors to the other sections, and Say hello.
- **Navigation**: there is no header bar. The hero sentence contains the four links; `Menu` is a small fixed disc that opens a full-screen overlay; `SideRail` puts bare contact icons on the left edge of each page's first screen.
- **Inner pages**: `/case-studies/` and `/case-studies/[slug]/` (generated from `projects`), `/posts/`, `/posts/load-balancing/` (with `RoundRobinDemo`), `/posts/design-system/`, `/tools/`, plus `/work/`, `/contact/` and the 404 restyled.
- **SEO**: per-page titles, descriptions and canonicals via `pageMetadata` in `lib/seo.ts`; `Person`, `WebSite`, `TechArticle` and breadcrumb JSON-LD; `app/sitemap.ts`; `app/robots.ts` naming search and AI crawlers (OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot and others); `public/llms.txt`.
- **Drafts**: anything with `draft: true` in `content/data.ts` (all three case studies, both posts) and the Tools page (`toolsDraft`) is built but served `noindex` and left out of the sitemap, because it still contains `[BRACKETED]` placeholders. The home page cannot be hidden this way.
- **`TODO.md`**: every placeholder and missing section, grouped by page, with the field or file to edit.

### Design decisions already made (do not reopen without asking)
- **Direction**: "Rooms", Atlantic palette, image-led project rooms. Earlier directions were rejected as derivative of existing styles (including the old Gumroad-like look), so avoid drifting back to bento tiles, hard shadows or yellow and black.
- **Single-page scroll, minimal clicks** on the home page. Deep content lives on its own pages.
- **Hero**: one sentence with the links in it, role label "Software Engineer", the footnote `*psst, Links are in the sentence` bottom right in small type. No email button, no tech-stack line, no photo.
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

### Where the code is behind the design
The design canvas (https://claude.ai/artifact/DNHugWh9YpSjg9dWrVfx2j, frames "Main page · Atlantic, image-led", "Main page · phone" and "Brand guide") was simplified after the commit. Bring the code in line:

- [ ] Project rooms: remove the Stack / Hardest problem / What I'd do differently row (`.facts` in `app/page.tsx`). Show the stack as one small line under the blurb. This also removes the home page's remaining placeholders.
- [ ] Project rooms: drop the "01 · Most recent" tag from the room head; keep only "2024 to 2025 · Automattic".
- [ ] "Read the case study": change from the outlined `.button` to the "go deeper" text link with the arrow icon.
- [ ] What I do: remove the 01 to 04 numerals and the location line.
- [ ] Doors room: remove the "There's more" label; replace "Open case studies" and similar with the arrow icon alone.
- [ ] Last room: replace the "That's the scroll" label with "Based in Portugal, working remotely."
- [ ] Design system post (`app/posts/design-system/page.tsx`): update to match the Brand guide frame, adding the Name, the four link kinds and Voice sections.
- [ ] Remove the `.button--outline`-style usage anywhere it no longer matches the four link kinds (the demo's Reset button is the one exception to review).

### Next steps after that
1. Work through `TODO.md`, starting with "Must fix before merging".
2. Add real screenshots under `public/images/` and set `image` / `mobileImage` in `projects`.
3. Write the case studies and posts, then remove their `draft` flags.
4. Replace the placeholder entries in `tools`.
5. Open a pull request with desktop and phone screenshots, per the guidelines above.
