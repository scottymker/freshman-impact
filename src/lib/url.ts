// Prefix a site-absolute path with the configured Astro base so links keep
// working whether this site is served at `/` (custom domain) or at
// `/freshman-impact/` (GitHub Pages project page).
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path.startsWith('/')) return path;
  if (path === '/') return base || '/';
  return base + path;
}
