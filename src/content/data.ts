// All copy, links and placeholders for the site live here.
// Anything in [SQUARE BRACKETS] is a placeholder that still needs real content.

export const site = {
  name: 'João Santos',
  role: 'Software Engineer',
  email: 'hello@joaofsantos.com',
  resume: '/assets/jsantos-cv.pdf',
  location: 'Lisbon, Portugal. I work remotely, on European hours.'
};

export type SocialKey = 'email' | 'linkedin' | 'github' | 'resume';

export const social: { key: SocialKey; label: string; url: string; external?: boolean }[] = [
  { key: 'email', label: 'Email', url: `mailto:${site.email}` },
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/jfcsantos', external: true },
  { key: 'resume', label: 'Resume', url: site.resume, external: true }
];

export const menuLinks = [
  { label: 'Work', url: '/#work' },
  { label: 'Work history', url: '/work/' },
  { label: 'Posts', url: '/posts/' },
  { label: 'Tools', url: '/tools/' },
  { label: 'Contact', url: `mailto:${site.email}` }
];

export const services = [
  {
    title: 'Product front ends',
    body: "React and TypeScript since 2015, on products like Tumblr's signup flow and Day One's offline-first web app."
  },
  {
    title: 'Across the stack',
    body: 'APIs on Bun and Elysia.js, PostgreSQL with Drizzle ORM, login and payments, deployed to Cloudflare or AWS.'
  },
  {
    title: 'AI features',
    body: 'I built the tools behind an in-app assistant: 22 of them, each with its own PII check. At Day One I led the move to AI-assisted development.'
  },
  {
    title: 'Technical leadership',
    body: 'Tech Lead for five engineers at Carlsberg, where release time dropped roughly 50%, and Frontend Chapter Lead at Bynder.'
  }
];

export const doors = [
  {
    title: 'Work history',
    body: 'Every role since 2013, with the full story behind the main projects.',
    url: '/work/',
    theme: 'sea'
  },
  {
    title: 'Tech posts',
    body: 'System design and other topics, explained with diagrams you can play with.',
    url: '/posts/',
    theme: 'coral'
  },
  {
    title: 'Tools',
    body: 'Side projects I built for myself and now share. Open one and use it.',
    url: '/tools/',
    theme: 'paper'
  }
] as const;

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
