import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://techawat45.github.io',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
