import { getCollection, type CollectionEntry } from 'astro:content';

export type WorkEntry = CollectionEntry<'work'>;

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

/** Entries with body text get their own page. */
export const hasPage = (entry: WorkEntry) => Boolean(entry.body?.trim());

export const workPath = (entry: WorkEntry) => `/work/${entry.id}/`;

export const entryName = (entry: WorkEntry) => entry.data.name ?? entry.data.company;

/** What `ScreenshotSlot` needs to draw an entry's picture. */
export const shot = ({ data }: WorkEntry) => ({
  image: data.image,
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
