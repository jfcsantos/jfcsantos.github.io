import { access, readFile } from 'node:fs/promises';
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

/** Smaller copies of a screenshot, saved next to it as `<name>-<width>.webp` (e.g. `tumblr-login-wall-640.webp`). */
const VARIANT_WIDTHS = [640, 1200];

/**
 * A `srcset` for a screenshot under /public: its smaller copies that exist, then the original. Browsers then fetch
 * and decode a picture the size it is shown, not the full capture.
 */
export async function imageSrcset(path: string) {
  const { width } = await imageSize(path);
  const variants = await Promise.all(
    VARIANT_WIDTHS.filter((w) => w < width).map(async (w) => {
      const variant = path.replace(/\.webp$/, `-${w}.webp`);
      return access(`public${variant}`).then(
        () => `${variant} ${w}w`,
        () => null
      );
    })
  );
  return [...variants.filter(Boolean), `${path} ${width}w`].join(', ');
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
 * A case study that is ready to be linked: it has a page and is no longer a draft. Draft pages are built only in
 * development (`src/lib/drafts.ts`); removing `draft: true` publishes the page and brings its links back.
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

const shortMonth = (value: string) => `${monthNames[Number(value.slice(5, 7)) - 1].slice(0, 3)} ${value.slice(0, 4)}`;

/** "Apr 2022" to "Apr 2025", for the whole of a span of entries at one employer ("Present" while it goes on). */
export function shortRange(entries: WorkEntry[]) {
  const start = entries.map(({ data }) => data.start).sort()[0];
  const open = entries.some(({ data }) => !data.end);
  const end = entries.map(({ data }) => data.end ?? '').sort().at(-1) ?? '';
  return {
    start: { value: start, label: shortMonth(start) },
    end: open ? undefined : { value: end, label: shortMonth(end) }
  };
}

/** "2024 to 2025" with `separator` ' to ', or a single year when it starts and ends in the same one. */
export function yearRange({ data }: WorkEntry, separator: string) {
  const from = data.start.slice(0, 4);
  const to = data.end ? data.end.slice(0, 4) : 'now';
  return from === to ? from : `${from}${separator}${to}`;
}
