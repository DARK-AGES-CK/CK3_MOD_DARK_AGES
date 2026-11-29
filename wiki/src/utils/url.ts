/**
 * Prefixes an internal path with Astro's configured base path (`import.meta.env.BASE_URL`)
 * so links and assets resolve accurately under GitHub Pages subpaths.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${base}/${cleanPath}` : `${base}/`;
}
