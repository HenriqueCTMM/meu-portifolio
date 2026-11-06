/** Normalize the public URL identically for compilation, static assets and tests. */
export function normalizeSiteUrl(value) {
  const site = new URL(value);
  if (!['http:', 'https:'].includes(site.protocol)) {
    throw new Error('SITE_URL must be an HTTP(S) URL.');
  }
  site.search = '';
  site.hash = '';
  site.pathname = `${site.pathname.replace(/\/+$/, '')}/`;
  return site;
}
