// @ts-check
import { defineConfig } from 'astro/config';

// A user site (repo named <username>.github.io) is served from the domain root,
// so no `base` path is needed. If a custom domain is added later, change `site`.
export default defineConfig({
  site: 'https://charliereiney5.github.io',
  trailingSlash: 'ignore',
});
