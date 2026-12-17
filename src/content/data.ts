// All copy, links and placeholders for the site live here.
// Anything in [SQUARE BRACKETS] is a placeholder that still needs real content.

/** The year I started working as a software engineer. */
export const careerStart = 2013;
/** Whole years since then, as of the build. */
export const careerYears = new Date().getFullYear() - careerStart;

export const site = {
  name: 'João Santos',
  role: 'Senior Product Engineer',
  /** The hero's supporting lines, in the order they are read; also the base of the page description. */
  lede: `${careerYears} years building software, leading engineering teams and launching my own products.`,
  past: 'Previously at Automattic (Tumblr, Day One), Carlsberg and Bynder.',
  status: 'Open to work · Lisbon / Remote',
  email: 'hello@joaofsantos.com',
  resume: '/assets/jsantos-cv.pdf'
};

/**
 * The projects on the home page, in the order they are shown: ids of entries in src/content/work/. Each needs a
 * `blurb`. The order is curated, not chronological; /work/ lists every role by date.
 */
export const selectedWork = ['tumblr', 'maio-labs', 'carlsberg-crm', 'day-one-journal', 'offline-rituals'];

/** "A little more about me", near the end of the home page. */
export const about = [
  'I live near Lisbon with my family. Becoming a dad is what led me to build Offline Rituals.',
  "When I'm away from my desk, there's a good chance I'm out on my bike."
];

/** "Get in touch.": the contact section at the end of the home page. */
export const contact = [
  "I'm open to Senior and Staff Product Engineer roles, permanent or contract.",
  'Based in Lisbon, working remotely across European time zones.'
];

export type SocialKey = 'email' | 'linkedin' | 'github' | 'resume';

export const social: { key: SocialKey; label: string; url: string; external?: boolean }[] = [
  { key: 'email', label: 'Email', url: `mailto:${site.email}` },
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/jfcsantos', external: true },
  { key: 'resume', label: 'CV', url: site.resume, external: true }
];

export const menuLinks = [
  { label: 'Selected work', url: '/#work' },
  { label: 'Work history', url: '/work/' },
  { label: 'CV', url: site.resume },
  { label: 'Contact', url: '/#contact' }
];

export type Tool = { name: string; body: string; stack: string; url?: string; source?: string; image?: string };

// Replace these with real side projects. The first one is shown as the featured tool.
// While `toolsDraft` is true the Tools page is hidden from search engines and the sitemap.
export const toolsDraft = true;

export const tools: Tool[] = [
  { name: '[TOOL NAME]', body: '[ONE LINE: WHAT IT DOES AND WHO IT IS FOR]', stack: '[STACK]' },
  { name: '[TOOL NAME]', body: '[ONE LINE: WHAT IT DOES AND WHO IT IS FOR]', stack: '[STACK]' },
  { name: '[TOOL NAME]', body: '[ONE LINE: WHAT IT DOES AND WHO IT IS FOR]', stack: '[STACK]' },
  { name: '[TOOL NAME]', body: '[ONE LINE: WHAT IT DOES AND WHO IT IS FOR]', stack: '[STACK]' }
];
