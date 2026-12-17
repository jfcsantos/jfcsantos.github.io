import type { APIRoute } from 'astro';

import { contact, site, social } from '@/content/data';
import { getPosts } from '@/lib/drafts';
import { absolute } from '@/lib/seo';
import { entryLabel, entryName, getSelectedWork, getWork, shortRange, type WorkEntry } from '@/lib/work';

/**
 * /llms.txt: the site in plain Markdown for AI assistants, built from the same data as the pages, so it says nothing
 * the pages do not. Published posts only.
 */

/** The work entries' `introHtml` as plain Markdown: paragraphs, then bullets. */
const toText = (html: string) =>
  html
    .replace(/<li>/g, '\n- ')
    .replace(/<\/p>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{2,}/g, '\n')
    .trim();

const linkedin = social.find((item) => item.key === 'linkedin')!;

function project(entry: WorkEntry) {
  const { data } = entry;
  const label = entryLabel(entry);
  const results = data.highlights?.filter((item) => item.value).map((item) => `${item.value} ${item.label}`);
  const note = data.highlights?.find((item) => !item.value)?.label;
  return [
    `### [${entryName(entry)}](${absolute(`/#${entry.id}`)})${label ? ` · ${label}` : ''}`,
    ...(data.blurb ?? []),
    ...(data.detail ? [data.detail] : []),
    ...(results?.length ? [`Results: ${results.join('; ')}.${note ? ` ${note}` : ''}`] : []),
    ...(data.tags?.length ? [`Technologies: ${data.tags.join(', ')}.`] : []),
    ...(data.productUrl ? [`Product: ${data.productUrl}`] : [])
  ].join('\n\n');
}

function role(entry: WorkEntry) {
  const { data } = entry;
  const range = shortRange([entry]);
  const dates = data.positionDates ?? `${range.start.label} – ${range.end?.label ?? 'Present'}`;
  const heading = [data.company, data.position ?? data.title, dates, data.employment].filter(Boolean).join(' · ');
  return [
    `### ${heading}`,
    ...(data.previously ? [`Previously ${data.previously}.`] : []),
    ...(data.introHtml ? [toText(data.introHtml)] : []),
    ...(data.earlier ? [] : [`Technologies: ${data.categories.join(', ')}.`])
  ].join('\n\n');
}

export const GET: APIRoute = async () => {
  const [selected, work, posts] = await Promise.all([getSelectedWork(), getWork(), getPosts()]);
  const published = posts.filter(({ data }) => !data.draft);
  const text = [
    `# ${site.name}`,
    `> ${site.role} based in Lisbon, Portugal. ${site.lede} ${site.past}`,
    contact.join('\n'),
    [
      `- [Portfolio](${absolute('/')}): introduction and five selected projects`,
      `- [Work history](${absolute('/work/')}): every role since 2013, with dates, responsibilities and technologies`,
      `- [Contact](${absolute('/#contact')}): ${site.email}`,
      `- [CV (PDF)](${absolute(site.resume)})`,
      `- [LinkedIn](${linkedin.url})`
    ].join('\n'),
    '## Selected work',
    ...selected.map(project),
    '## Work history',
    ...work.map(role),
    ...(published.length
      ? ['## Articles', published.map(({ id, data }) => `- [${data.title}](${absolute(`/posts/${id}/`)}): ${data.summary}`).join('\n')]
      : [])
  ].join('\n\n');
  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
