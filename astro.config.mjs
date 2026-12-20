import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bleext.com',
  output: 'static',
  integrations: [sitemap({
    filter: (url) => !/\/(author|page|feed)\//.test(new URL(url).pathname),
  })],
  devToolbar: { enabled: false },
});
