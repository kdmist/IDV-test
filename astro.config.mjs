import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import svelte from '@astrojs/svelte';

export default defineConfig({
  output: 'server',
  integrations: [tailwind(),
    svelte()
  ],
  devToolbar: {
    enabled: false
  }
});
