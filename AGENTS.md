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
