// All copy, links and placeholders for the site live here.
// Anything in [SQUARE BRACKETS] is a placeholder that still needs real content.

export const site = {
  name: 'João Santos',
  role: 'Senior Product Engineer',
  email: 'hello@joaofsantos.com',
  resume: '/assets/jsantos-cv.pdf',
  availability: "Available now for senior and staff product roles, permanent or contract. I'm in Lisbon and work remotely, on European hours."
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
  { label: 'Contact', url: `mailto:${site.email}` }
];

export const services = [
  {
    title: 'Product front ends',
    body: "React and TypeScript since 2015. I owned Tumblr's signup, onboarding and content discovery, and built the client-side merging in Day One's offline-first, encrypted web app."
  },
  {
    title: 'Across the stack',
    body: 'APIs on Bun and Elysia.js, PostgreSQL with Drizzle ORM, access control for multi-tenant health data, login and payments, deployed to Cloudflare or AWS.'
  },
  {
    title: 'AI features',
    body: "I built the harness and 22 tools behind an in-app assistant for clinics, each tool with its own PII check, and made navigation ask the model only as a last resort. At Day One I led the move to AI-assisted development."
  },
  {
    title: 'Technical leadership',
    body: "Tech Lead for five engineers at Carlsberg, where release time dropped roughly 50%, and Frontend Chapter Lead for five at Bynder. At Carlsberg I also got teams I didn't manage onto one design system."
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
