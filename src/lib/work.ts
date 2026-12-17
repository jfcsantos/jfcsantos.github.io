import { readFile } from 'node:fs/promises';
import { imageMetadata } from 'astro/assets/utils';
import { getCollection, type CollectionEntry } from 'astro:content';
import { selectedWork } from '@/content/data';

export type WorkEntry = CollectionEntry<'work'>;

const sizes = new Map<string, Promise<{ width: number; height: number }>>();

/** Pixel size of an image under /public, so `<img>` can reserve its space before the file loads. */
export function imageSize(path: string) {
  let size = sizes.get(path);
  if (!size) {
    size = readFile(`public${path}`).then(async (file) => {
      const { width, height } = await imageMetadata(file, path);
      return { width, height };
    });
    sizes.set(path, size);
  }
  return size;
}

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

const monthLabel = (value: string) => `${monthNames[Number(value.slice(5, 7)) - 1]} ${value.slice(0, 4)}`;

/** Every entry, newest first. */
export async function getWork(): Promise<WorkEntry[]> {
  return (await getCollection('work')).sort((a, b) => b.data.start.localeCompare(a.data.start));
}

/** The home page's projects, in the curated order of `selectedWork`. */
export async function getSelectedWork(): Promise<WorkEntry[]> {
  const work = await getCollection('work');
  return selectedWork.map((id) => {
    const entry = work.find((item) => item.id === id);
    if (!entry?.data.blurb) throw new Error(`selectedWork: "${id}" needs a work entry with a blurb`);
    return entry;
  });
}

/** Entries with body text get their own page. */
export const hasPage = (entry: WorkEntry) => Boolean(entry.body?.trim());

/**
 * A case study that is ready to be linked: it has a page and is no longer a draft. Draft pages are still built at
 * their URL, but nothing links to them; removing `draft: true` brings the links back one entry at a time.
 */
export const isPublished = (entry: WorkEntry) => hasPage(entry) && !entry.data.draft;

export const workPath = (entry: WorkEntry) => `/work/${entry.id}/`;

export const entryName = (entry: WorkEntry) => entry.data.name ?? entry.data.company;

/** The small line above an entry's headline on the home page, or nothing when it would repeat the headline. */
export function entryLabel(entry: WorkEntry) {
  const label = entry.data.label ?? entry.data.company;
  return label === entryName(entry) ? undefined : label;
}

/** What `ScreenshotSlot` needs to draw an entry's picture. */
export const shot = ({ data }: WorkEntry) => ({
  image: data.image,
  alt: data.imageAlt,
  mobileImage: data.mobileImage,
  phone: data.phone,
  beforeImage: data.beforeImage,
  frame: data.frame,
  focus: data.focus,
  mark: data.mark,
  steps: data.steps
});

/** "January 2024 - April 2025", as on /work/. */
export const monthRange = ({ data }: WorkEntry) =>
  `${monthLabel(data.start)} - ${data.end ? monthLabel(data.end) : 'now'}`;

/** "2024 to 2025" with `separator` ' to ', or a single year when it starts and ends in the same one. */
export function yearRange({ data }: WorkEntry, separator: string) {
  const from = data.start.slice(0, 4);
  const to = data.end ? data.end.slice(0, 4) : 'now';
  return from === to ? from : `${from}${separator}${to}`;
}
