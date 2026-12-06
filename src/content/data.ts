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
  { label: 'Case studies', url: '/case-studies/' },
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
    slug: 'maio-labs',
    name: 'AI assistant for clinics',
    tag: 'Most recent',
    company: 'Maio Labs',
    role: 'Software & AI Engineer (contract)',
    when: '2026',
    theme: 'blue',
    draft: true,
    image: '/images/maio-labs-resolver.svg',
    mobileImage: '/images/maio-labs-resolver-phone.svg',
    blurb:
      'I was principal contributor to a multi-tenant healthcare platform for clinics. I designed its access control and built the tools behind its AI assistant, which reached client testing as an MVP.',
    summary:
      'A multi-tenant healthcare platform for clinics, where I designed the access control and built the 22 tools behind its in-app AI assistant, an MVP that reached client testing.',
    stack: 'React 19, Bun, Elysia.js, Drizzle ORM, PostgreSQL 16, model APIs',
    team: 'Maio Labs product team, where I was principal contributor',
    hardest:
      'Choosing how the assistant finds a screen. My first design used embedding search, but clinic staff needed predictable answers, so the resolver tries an exact path, a cache and keyword matching across 67 screens, and asks the model only when all three miss.',
    differently:
      'Give the assistant its own permission instead of borrowing the clinical-edit one, filter navigation by permission, and add a rate limit. I documented all three gaps myself.',
    problem:
      'Clinics needed one system for client management, scheduling, session tracking, treatment plans and invoicing, shared by many organizations. Staff also wanted an assistant that could answer questions about their clients and take them to the right screen, by text or voice, in English and Portuguese.',
    constraints:
      "Every record was health data belonging to one clinic, so access rules had to be right from the first screen. Client data and the inference layer had to run on the client's own servers. And retrieval came from an internal platform that colleagues built, so the assistant worked through it.",
    did: [
      "Designed the role-based access control: one permission vocabulary of resource, action and an optional scope (own, clinical or financial, for example), five role presets per organization, checks on both API routes and the UI, and audit tests that fail when code uses a permission that doesn't exist.",
      "Built the assistant's agent harness and 22 tools (21 read-only, 1 for navigation), each with a PII check: admins and managers see every client's personal details, everyone else only their own clients'. Personal data went only to local inference.",
      'Replaced the embedding search in my first design with a deterministic resolver: exact path, then cache, then keyword match over 67 screens, with the model as the last step.'
    ],
    outcome: [
      { metric: '22', label: 'assistant tools, each with its own PII check' },
      { metric: '67', label: 'screens reachable by text or voice' },
      { metric: '5', label: 'role presets per organization' }
    ]
  },
  {
    slug: 'offline-rituals',
    name: 'Offline Rituals',
    tag: 'My own product',
    company: 'Offline Rituals',
    role: 'Solo builder',
    when: '2025 to now',
    theme: 'coral',
    draft: true,
    image: '/images/offline-rituals.jpg',
    blurb:
      'On parental leave I designed, built and launched a paid monthly ritual service on my own. Rituals go out by email, SMS and a web app people use for journaling.',
    summary:
      'A monthly ritual delivery service I designed, built, shipped and monetized on my own during parental leave, with email, SMS and a journaling web app.',
    stack: 'Next.js, Cloudflare, Better Auth, Creem, Resend, Twilio, PostHog',
    team: 'Just me',
    hardest:
      'The seams between the parts. Payments, login and delivery over email, SMS and the web app each worked on their own, and most of the attention went into making them work together.',
    differently: '[ONE SENTENCE]',
    problem:
      'I had an idea for a monthly ritual subscription and a year of parental leave. It would only count as a product once people could pay for it, and I was building all of it myself.',
    constraints:
      'One person for the product, the design, the code and the payments, with every ritual going out on three channels: email, SMS and the web app.',
    did: [
      'Deployed the web app to Cloudflare with OpenNext, with Better Auth for login.',
      'Deployed Creem for payments, Resend for email and Twilio for SMS, so each monthly ritual reaches subscribers on every channel.',
      'Built the journaling space and the ritual archive in the web app, and added PostHog analytics.'
    ],
    outcome: [
      { metric: 'Live', label: 'at offlinerituals.com, taking payments' },
      { metric: '3', label: 'delivery channels: email, SMS and the web app' }
    ]
  },
  {
    slug: 'day-one-journal',
    name: 'Day One Journal',
    tag: 'Encrypted and offline-first',
    company: 'Automattic',
    role: 'Senior Frontend Engineer',
    when: '2024 to 2025',
    theme: 'navy',
    draft: true,
    blurb:
      "I worked on Day One's web app, where journals are encrypted in the browser and keep working offline. I built virtualized lists for big journals and the client-side merging that keeps one device's edits from overwriting another's.",
    summary:
      "Performance work and features for Day One's offline-first web app, where journal content is encrypted client-side: virtualized journal lists and conflict handling across devices.",
    stack: 'React, TypeScript, MobX, PWA',
    team: 'Day One web team at Automattic, which made its own product decisions',
    hardest:
      'Conflicts between devices. The server kept whichever write arrived last, so the client had to notice when two devices changed the same entry, decide what to keep and merge the rest, without the server ever reading the content.',
    differently:
      "Benchmark the performance work. The virtualized lists kept big journals responsive, but I never measured them, so I can't put a number on it.",
    problem:
      'The web app had launched before I joined. It had to cope with large journals full of media, written on more than one device, and the server kept the last write, so an edit on one device could silently replace an edit on another.',
    constraints:
      'Journal content is encrypted client-side, end to end, so conflicts had to be found and merged on the client. And the app had to keep working offline.',
    did: [
      'Implemented virtualized scrolling for large journal lists with media previews, so big collections stay responsive.',
      "Built client-side conflict detection and merging for one person's edits across devices, over the encrypted data layer.",
      'Led the move to AI-assisted development across Day One product development, with Cursor, Claude Code and GitHub Codex for planning, documentation and implementation.'
    ],
    outcome: [{ metric: '~20%', label: 'growth in web daily active users over the period' }]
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
      "I led the rebuild of Tumblr's signup, onboarding and content discovery. Tested against a holdout, it brought roughly 2% more signups and 5% more daily active users.",
    summary:
      "The rebuild of Tumblr's signup, onboarding and content discovery, tested against a holdout: roughly 2% more signups and 5% more daily active users.",
    stack: 'React, TypeScript, GraphQL',
    team: 'Tumblr user-acquisition team at Automattic; I owned signup, onboarding and content discovery',
    hardest:
      "The login walls. Registrations jumped, and long-time users pushed back hard, some talking about a boycott if the walls weren't reverted. I put the experiment results next to that feedback in a public forum and argued for a softer version, which is what shipped.",
    differently:
      "Set guardrails before launch: next to signups, track what existing users do and say, so a jump in one number can't hide a cost somewhere else.",
    problem:
      "Too few visitors signed up, and too few new users stayed. There were no signup prompts, the form had too many fields, and onboarding didn't give people a reason to come back.",
    constraints:
      "A social platform used by millions, with long-time users who notice every change. Anything that put content behind a login had to be weighed against how they'd react.",
    did: [
      'Rebuilt signup with fewer form fields and social logins.',
      'Owned onboarding and content discovery, with better category suggestions for new users.',
      'Built login walls as an experiment, then argued for a softer version once the results and the community feedback were in. The softer version shipped.'
    ],
    outcome: [
      { metric: '~2%', label: 'more signups, against a holdout' },
      { metric: '~5%', label: 'more daily active users, against a holdout' }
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
      "I led development of an offline-first CRM app for Carlsberg's sales reps that replaced licensed software. Then, as Tech Lead for five engineers, I set up the pipeline that cut release time by roughly 50%.",
    summary:
      "An offline-first CRM for Carlsberg's sales reps that replaced licensed software, then a team of five, a micro-frontend architecture and release time down roughly 50%.",
    stack: 'React, TypeScript, Redux, Mapbox, AWS Lambda, GitHub Actions',
    team: 'Five engineers, whom I line-managed as Tech Lead (2020 to 2021)',
    hardest:
      'Updates that never arrived. After releases, reps on iPhones and iPads were still on old versions, some of them very old. The cause was a WebKit bug that keeps home-screen web apps on old assets after a new service worker ships. I worked around it in the app: versioned cache names with old caches deleted on activation, skipWaiting and clients.claim, no-cache headers on the service worker file, and an in-app prompt to reload when a new version is ready.',
    differently: 'Version every cache from the first release, and assume a home-screen app never closes on its own.',
    problem:
      'Carlsberg paid for licensed CRM software, and its sales reps needed an app that worked on their iPhones and iPads with or without a connection. Later, when I was Tech Lead, several frontend teams were building products on different patterns, and releases went through paid third-party vendors.',
    constraints:
      "Browser storage was the big worry for an offline-first web app, so not every feature worked offline. Web still won over native: it was faster and cheaper to build, the team already knew it, and Carlsberg controlled the reps' devices.",
    did: [
      'Led development of the CRM progressive web app and built its map-first interface on Mapbox, offline-first with multi-device sync.',
      'Implemented CI/CD on GitHub Actions, taking paid vendors out of the release path, with an automated test suite gating every release.',
      'Set up a micro-frontend architecture in React, TypeScript and GraphQL and coached other frontend teams onto shared patterns, with a design system library in Storybook.'
    ],
    outcome: [
      { metric: '~50%', label: 'less time per release, reaching continuous delivery' },
      { metric: '5', label: 'engineers I line-managed as Tech Lead' }
    ]
  }
];

export const earlierRoles = [
  { when: '2016 – 2019', company: 'Bynder', line: 'Senior Frontend Engineer, then Frontend Chapter Lead for five engineers. An enterprise digital asset management platform.' },
  { when: '2015 – 2016', company: 'Cancer Research UK', line: 'Lead Frontend Engineer. The digital fundraising platform and a donation feed connected to payment processing.' },
  { when: '2015', company: 'Mass1', line: 'Full-stack Engineer. Led the Disasters Emergency Committee fundraising platform, with Stripe and PayPal end to end.' },
  { when: '2013 – 2014', company: 'Encore Tickets', line: 'Full-stack Engineer. Content platforms and middleware.' },
  { when: '2013', company: 'HP', line: 'Web Developer. Intranet sites for global teams.' }
];

export const doors = [
  {
    title: 'Case studies',
    body: "The problem, what I built and what I'd do differently, project by project.",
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
