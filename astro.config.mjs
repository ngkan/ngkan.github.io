import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://ngkan.me',
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      theme: 'github-light',
    },
  },
  redirects: {
    '/blog': '/blogging/',
    '/blog/1755605462367-odrs-graphic-matroid': '/blogging/1755605462367-odrs-graphic-matroid/',
    '/writing/1755605462367-odrs-graphic-matroid': '/blogging/1755605462367-odrs-graphic-matroid/',
  },
});
