import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

export default defineConfig({
  trailingSlash: 'always',
  integrations: [mdx(), react()],
  // Plain <pre><code>: Shiki colours would break the six-colour palette.
  markdown: { syntaxHighlight: false }
});
