// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const blogDir = 'src/content/blog';
const draftPaths = readdirSync(blogDir, { recursive: true, encoding: 'utf8' })
  .filter((file) => /^[^/]+\/index\.mdx?$/.test(file))
  .filter((file) => /^draft:\s*true\s*$/m.test(readFileSync(join(blogDir, file), 'utf8').split(/^---$/m)[1] ?? ''))
  .map((file) => `/blog/${dirname(file).replace(/^\d{4}-\d{2}-\d{2}-/, '')}/`);

export default defineConfig({
  site: 'https://faithfull.me',
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-dark',
        dark: 'github-dark',
      },
    },
  },
  integrations: [mdx(), sitemap({ filter: (page) => !draftPaths.includes(new URL(page).pathname) })],
});
