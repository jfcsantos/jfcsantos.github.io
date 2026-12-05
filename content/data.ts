// All copy, links and placeholders for the site live here.
// Anything in [SQUARE BRACKETS] is a placeholder that still needs real content.

export const site = {
  name: 'João Santos',
  role: 'Software Engineer',
  email: 'hello@joaofsantos.com',
  resume: '/assets/jsantos-cv.pdf',
  location: 'Based in Portugal, working remotely.'
};

export type SocialKey = 'email' | 'linkedin' | 'github' | 'resume';

export const social: { key: SocialKey; label: string; url: string; external?: boolean }[] = [
  { key: 'email', label: 'Email', url: `mailto:${site.email}` },
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/joaofcsantos', external: true },
  { key: 'github', label: 'GitHub', url: 'https://github.com/jfcsantos', external: true },
  { key: 'resume', label: 'Resume', url: site.resume, external: true }
];

export const menuLinks = [
  { label: 'Work', url: '/#work' },
  { label: 'Case studies', url: '/case-studies/' },
  { label: 'Posts', url: '/posts/' },
  { label: 'Tools', url: '/tools/' },
  { label: 'Contact', url: `mailto:${site.email}` }
];

export const services = [
  {
    title: 'Product front ends',
    body: 'React and TypeScript apps, taken from a rough idea to something shipped and maintained.'
  },
  {
    title: 'Offline-first web apps',
    body: 'PWAs that keep working on a bad connection, as on Day One and the Carlsberg CRM.'
  },
  {
    title: 'Front-end architecture',
    body: 'Microfrontends, GraphQL and large codebases that many teams can work in at once.'
  },
  {
    title: 'Technical leadership',
    body: 'Leading and mentoring front-end teams, with CI/CD and serverless set up to match.'
  }
];

export type Theme = 'navy' | 'coral' | 'blue';

export type Project = {
  slug: string;
  name: string;
  tag: string;
  company: string;
  role: string;
  when: string;
  theme: Theme;
  blurb: string;
  summary: string;
  stack: string;
  team: string;
  /** Path under /public, e.g. '/images/day-one.png'. Leave undefined to show the placeholder frame. */
  image?: string;
  mobileImage?: string;
  hardest: string;
  differently: string;
  problem: string;
  constraints: string;
  did: string[];
  outcome: { metric: string; label: string }[];
  /** Draft pages are built but hidden from search engines and the sitemap. Remove once the placeholders are filled in. */
  draft?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'day-one-journal',
    name: 'Day One Journal',
    tag: 'Most recent',
    company: 'Automattic',
    role: 'Senior Frontend Engineer',
    when: '2024 to 2025',
    theme: 'navy',
    draft: true,
    blurb:
      'I shipped user-facing features for a journaling app people trust with their private writing, built offline-first so nothing is lost on a bad connection.',
    summary:
      'User-facing features for a journaling app people trust with their private writing, built offline-first so nothing is lost on a bad connection.',
    stack: 'React, TypeScript, MobX, PWA',
    team: '[TEAM SIZE AND SHAPE]',
    hardest: '[ONE SENTENCE]',
    differently: '[ONE SENTENCE]',
    problem: '[TWO OR THREE SENTENCES: WHAT WAS BROKEN OR MISSING, AND FOR WHOM]',
    constraints: '[WHAT MADE IT HARD: OFFLINE SUPPORT, EXISTING CODE, DEADLINES, TEAM SIZE]',
    did: ['[FIRST THING YOU BUILT OR DECIDED]', '[SECOND]', '[THIRD]'],
    outcome: [
      { metric: '[METRIC]', label: '[WHAT IT MEASURES]' },
      { metric: '[METRIC]', label: '[WHAT IT MEASURES]' },
      { metric: '[METRIC]', label: '[WHAT IT MEASURES]' }
    ]
  },
  {
    slug: 'tumblr',
    name: 'Tumblr',
    tag: 'At scale',
    company: 'Automattic',
    role: 'Senior Frontend Engineer',
    when: '2022 to 2024',
    theme: 'coral',
    draft: true,
    blurb:
      'I delivered front-end features to millions of people, and contributed to Gutenberg and WordPress along the way.',
    summary: 'Front-end features for millions of people, plus contributions to Gutenberg and WordPress.',
    stack: 'React, TypeScript, large-scale web app',
    team: '[TEAM SIZE AND SHAPE]',
    hardest: '[ONE SENTENCE]',
    differently: '[ONE SENTENCE]',
    problem: '[TWO OR THREE SENTENCES: WHAT WAS BROKEN OR MISSING, AND FOR WHOM]',
    constraints: '[WHAT MADE IT HARD: SCALE, EXISTING CODE, DEADLINES, TEAM SIZE]',
    did: ['[FIRST THING YOU BUILT OR DECIDED]', '[SECOND]', '[THIRD]'],
    outcome: [
      { metric: '[METRIC]', label: '[WHAT IT MEASURES]' },
      { metric: '[METRIC]', label: '[WHAT IT MEASURES]' },
      { metric: '[METRIC]', label: '[WHAT IT MEASURES]' }
    ]
  },
  {
    slug: 'carlsberg-crm',
    name: 'Carlsberg CRM',
    tag: 'Leading a team',
    company: 'Carlsberg Group',
    role: 'Senior Frontend Engineer, then Tech Lead',
    when: '2019 to 2021',
    theme: 'blue',
    draft: true,
    blurb:
      'I built an offline-ready app for people working in the field, then became tech lead and moved several products onto a microfrontend architecture.',
    summary:
      'An offline-ready app for people working in the field, then a microfrontend architecture across several products.',
    stack: 'React, Redux, AWS Lambda, GitHub Actions',
    team: '[TEAM SIZE AND SHAPE]',
    hardest: '[ONE SENTENCE]',
    differently: '[ONE SENTENCE]',
    problem: '[TWO OR THREE SENTENCES: WHAT WAS BROKEN OR MISSING, AND FOR WHOM]',
    constraints: '[WHAT MADE IT HARD: OFFLINE SUPPORT, SEVERAL PRODUCTS, DEADLINES, TEAM SIZE]',
    did: ['[FIRST THING YOU BUILT OR DECIDED]', '[SECOND]', '[THIRD]'],
    outcome: [
      { metric: '[METRIC]', label: '[WHAT IT MEASURES]' },
      { metric: '[METRIC]', label: '[WHAT IT MEASURES]' },
      { metric: '[METRIC]', label: '[WHAT IT MEASURES]' }
    ]
  }
];

export const earlierRoles = [
  { when: '2016 – 2019', company: 'Bynder', line: 'Senior Frontend Engineer. A GraphQL architecture for a SaaS platform.' },
  {
    when: '2015 – 2016',
    company: 'Cancer Research UK',
    line: 'Lead Frontend Engineer. Digital fundraising and a live donation feed.'
  },
  { when: '2015', company: 'Mass1', line: 'Full-stack Engineer. The DEC fundraising platform.' },
  { when: '2013 – 2014', company: 'Encore Tickets', line: 'Full-stack Engineer. Content platforms and middleware.' },
  { when: '2013', company: 'HP', line: 'Web Developer. Intranet sites for global teams.' }
];

export const doors = [
  {
    title: 'Case studies',
    body: 'How the work in my previous roles got done, with demos you can use.',
    url: '/case-studies/',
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

export type Post = { slug: string; title: string; topic: string; summary: string; draft?: boolean };

export const posts: Post[] = [
  {
    slug: 'load-balancing',
    title: 'Load balancing',
    topic: 'System design',
    summary: 'How traffic gets shared across servers, and what happens when one of them falls over.',
    draft: true
  },
  {
    slug: 'design-system',
    title: 'The design system behind this site',
    topic: 'Design systems',
    summary: 'The colours, type, spacing and components this site is built from, shown live.',
    draft: true
  }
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
