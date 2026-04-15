import { defineConfig } from 'astro/config';

// Currently deploying to a GitHub Pages project page.
// When you move to the custom domain freshmanimpact.net:
//   1. Add a `public/CNAME` file containing `freshmanimpact.net`
//   2. Change `site` to 'https://freshmanimpact.net' and `base` to '/'
export default defineConfig({
  site: 'https://scottymker.github.io',
  base: '/freshman-impact/',
  trailingSlash: 'ignore',
});
