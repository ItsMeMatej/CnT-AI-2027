// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cnt-ai.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  compressHTML: true,
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
