// Checks the production build in dist/ for search and sharing mistakes. Run after `npm run build`: `npm run check:seo`.
// No dependencies: it reads the built files directly. Exits non-zero, listing every problem, if anything fails.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ORIGIN = 'https://joaofsantos.com';
const DIST = 'dist';
const problems = [];
const fail = (file, message) => problems.push(`${file}: ${message}`);

if (!existsSync(DIST)) {
  console.error('dist/ is missing: run `npm run build` first.');
  process.exit(1);
}

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
const all = files(DIST);
const html = all.filter((file) => file.endsWith('.html'));

/** The URL path a built file is served at: dist/work/index.html is /work/. */
const urlPath = (file) => `/${relative(DIST, file).split(sep).join('/')}`.replace(/index\.html$/, '');
const pathExists = (path) => {
  const clean = decodeURI(path.split(/[?#]/)[0]);
  return [join(DIST, clean), join(DIST, clean, 'index.html')].some((file) => existsSync(file) && statSync(file).isFile());
};
const redirects = readFileSync(join(DIST, '_redirects'), 'utf8')
  .split('\n')
  .filter((line) => line.trim() && !line.startsWith('#'))
  .map((line) => line.trim().split(/\s+/)[0]);

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const metas = (page, key, value) => [...page.matchAll(/<meta\s[^>]*>/g)].map(([tag]) => tag).filter((tag) => attr(tag, key) === value);
const ids = (page) => new Set([...page.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));

// Drafts, from the sources: none of them may appear in the build.
const drafts = ['posts', 'work'].flatMap((collection) =>
  readdirSync(join('src/content', collection))
    .filter((name) => name.endsWith('.mdx') && /^draft:\s*true\s*$/m.test(readFileSync(join('src/content', collection, name), 'utf8')))
    .map((name) => `/${collection}/${name.replace(/\.mdx$/, '')}/`)
);
const draftToolsPage = /export const toolsDraft = true/.test(readFileSync('src/content/data.ts', 'utf8'));

const pages = new Map();
const titles = new Map();
for (const file of html) {
  const page = readFileSync(file, 'utf8');
  const path = urlPath(file);
  const is404 = path === '/404.html';
  pages.set(path, page);

  const titleTags = page.match(/<title>([^<]*)<\/title>/g) ?? [];
  if (titleTags.length !== 1) fail(file, `${titleTags.length} <title> elements`);
  const title = page.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) fail(file, 'empty title');
  else if (!is404) titles.set(title, [...(titles.get(title) ?? []), path]);

  const descriptions = metas(page, 'name', 'description');
  if (descriptions.length !== 1 || !attr(descriptions[0], 'content')?.trim()) fail(file, 'needs exactly one non-empty meta description');
  if (!/<html lang="en-GB">/.test(page)) fail(file, 'missing lang="en-GB"');
  if (!/<meta charset="utf-8"/.test(page)) fail(file, 'missing UTF-8 charset');
  if (metas(page, 'name', 'keywords').length) fail(file, 'meta keywords');

  const robots = attr(metas(page, 'name', 'robots')[0] ?? '', 'content') ?? '';
  if (is404) {
    if (!robots.includes('noindex')) fail(file, 'the 404 page must be noindex');
  } else {
    if (robots.includes('noindex')) fail(file, 'indexable page is noindex in the production build');
    const canonical = page.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== `${ORIGIN}${path}`) fail(file, `canonical is ${canonical}, expected ${ORIGIN}${path}`);
    const ogUrl = attr(metas(page, 'property', 'og:url')[0] ?? '', 'content');
    if (ogUrl !== canonical) fail(file, `og:url ${ogUrl} differs from the canonical`);
  }

  for (const key of ['og:title', 'og:description', 'og:image', 'og:image:alt', 'og:type']) {
    if (!attr(metas(page, 'property', key)[0] ?? '', 'content')) fail(file, `missing ${key}`);
  }
  for (const key of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!attr(metas(page, 'name', key)[0] ?? '', 'content')) fail(file, `missing ${key}`);
  }
  const image = attr(metas(page, 'property', 'og:image')[0] ?? '', 'content') ?? '';
  if (!image.startsWith(`${ORIGIN}/`) || !pathExists(image.slice(ORIGIN.length))) fail(file, `og:image ${image} is not a built file on ${ORIGIN}`);

  // Structured data: valid JSON, one graph, the shared person.
  const blocks = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => match[1]);
  if (blocks.length !== 1) fail(file, `${blocks.length} JSON-LD blocks, expected one graph`);
  for (const block of blocks) {
    try {
      const data = JSON.parse(block);
      const nodes = data['@graph'] ?? [];
      if (data['@context'] !== 'https://schema.org') fail(file, 'JSON-LD @context is not https://schema.org');
      if (!nodes.some((node) => node['@id'] === `${ORIGIN}/#person` && node['@type'] === 'Person')) fail(file, 'JSON-LD has no shared Person');
      if (nodes.filter((node) => node['@type'] === 'Person').length !== 1) fail(file, 'JSON-LD defines more than one Person');
      for (const node of nodes) if (!node['@type']) fail(file, `JSON-LD node without @type: ${JSON.stringify(node).slice(0, 60)}`);
    } catch (error) {
      fail(file, `invalid JSON-LD: ${error.message}`);
    }
  }
}

for (const [title, paths] of titles) if (paths.length > 1) fail(paths.join(', '), `duplicate title "${title}"`);

// Internal links and their fragments resolve to built pages.
for (const [path, page] of pages) {
  for (const [, href] of page.matchAll(/\shref="(\/[^"]*|#[^"]*)"/g)) {
    if (href.startsWith('//')) continue;
    const [target, fragment] = href.startsWith('#') ? [path, href.slice(1)] : href.split('#');
    const clean = target.split('?')[0];
    if (!pathExists(clean) && !redirects.includes(clean)) {
      fail(path, `broken link ${href}`);
      continue;
    }
    if (fragment && pages.has(clean) && !ids(pages.get(clean)).has(fragment)) fail(path, `link ${href}: no id "${fragment}" on ${clean}`);
  }
}

// Text outputs: no development or preview hosts, no drafts.
const textual = all.filter((file) => /\.(html|xml|txt|json|js|css)$/.test(file) || file.endsWith('_headers') || file.endsWith('_redirects'));
const devHost = /\b(localhost|127\.0\.0\.1|0\.0\.0\.0|192\.168\.\d+\.\d+|[\w-]+\.trycloudflare\.com|[\w-]+\.ts\.net|[\w.-]+\.pages\.dev)\b/;
for (const file of textual) {
  const text = readFileSync(file, 'utf8');
  const host = text.match(devHost)?.[0];
  if (host) fail(file, `development or preview host "${host}"`);
  if (!file.endsWith('_headers') && /workers\.dev/.test(text)) fail(file, 'mentions workers.dev');
  for (const draft of drafts) if (text.includes(draft)) fail(file, `mentions draft ${draft}`);
  if (draftToolsPage && /"\/tools\/"|\/tools\/</.test(text)) fail(file, 'mentions the draft Tools page');
}
for (const draft of drafts) if (pathExists(draft)) fail(draft, 'draft page is built');
if (draftToolsPage && pathExists('/tools/')) fail('/tools/', 'draft Tools page is built');

// Sitemap: canonical, built, indexable pages only.
const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!locs.includes(`${ORIGIN}/`)) fail('sitemap.xml', 'home page missing');
for (const loc of locs) {
  const path = loc.slice(ORIGIN.length);
  if (!loc.startsWith(`${ORIGIN}/`) || !loc.endsWith('/')) fail('sitemap.xml', `non-canonical URL ${loc}`);
  else if (!pages.has(path)) fail('sitemap.xml', `${loc} is not a built page`);
  else if (/<meta name="robots" content="noindex/.test(pages.get(path))) fail('sitemap.xml', `${loc} is noindex`);
}
if (/<priority>|<changefreq>/.test(sitemap)) fail('sitemap.xml', 'priority or changefreq present');

// robots.txt and the share image.
const robots = existsSync(join(DIST, 'robots.txt')) ? readFileSync(join(DIST, 'robots.txt'), 'utf8') : '';
if (!robots) fail('robots.txt', 'missing');
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail('robots.txt', 'does not point at the sitemap');
if (/^Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt', 'disallows the whole site for some crawler');
const headersFile = readFileSync(join(DIST, '_headers'), 'utf8');
if (!/^\/\*\.txt\s*\n\s+Content-Type: text\/plain; charset=utf-8/m.test(headersFile)) fail('_headers', 'no UTF-8 Content-Type for .txt files (llms.txt has non-ASCII text)');
const og = readFileSync(join(DIST, 'og.png'));
const [ogWidth, ogHeight] = [og.readUInt32BE(16), og.readUInt32BE(20)];
const home = pages.get('/') ?? '';
const declared = ['og:image:width', 'og:image:height'].map((key) => Number(attr(metas(home, 'property', key)[0] ?? '', 'content')));
if (ogWidth !== declared[0] || ogHeight !== declared[1]) fail('og.png', `is ${ogWidth} × ${ogHeight}, but the pages declare ${declared[0]} × ${declared[1]}`);
if (ogWidth < 1200 || Math.abs(ogWidth / ogHeight - 1200 / 630) > 0.01) fail('og.png', `is ${ogWidth} × ${ogHeight}; link previews want 1.91:1, at least 1200 wide`);

if (problems.length) {
  console.error(`SEO check: ${problems.length} problem(s)\n${problems.map((problem) => `  - ${problem}`).join('\n')}`);
  process.exit(1);
}
console.log(`SEO check: ${html.length} pages, ${locs.length} sitemap URLs, no problems.`);
