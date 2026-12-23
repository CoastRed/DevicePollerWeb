const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Resolve a site-local absolute path against Astro's configured base path. */
export function withBase(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}
