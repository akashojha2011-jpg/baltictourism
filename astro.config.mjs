import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://baltictourism.example',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx()],
  build: {
    format: 'directory',
  },
  vite: {
    optimizeDeps: {
      include: ['leaflet'],
    },
  },
});
