import { defineConfig } from 'astro/config';

// Update `site` to the final domain when DNS is ready.
// `base` should be '/' for a custom domain or '/freshman-impact/' for a
// GitHub Pages project page at <user>.github.io/freshman-impact/.
export default defineConfig({
  site: 'https://freshmanimpact.net',
  base: '/',
  trailingSlash: 'ignore',
});
