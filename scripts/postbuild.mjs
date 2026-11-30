import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { normalizeSiteUrl } from './site.mjs';

const config = JSON.parse(await readFile(new URL('../site.config.json', import.meta.url), 'utf8'));
const site = normalizeSiteUrl(process.env['SITE_URL'] || config.url);
const output = new URL('../dist/henrique-portfolio/browser/', import.meta.url);
const urls = (await readdir(output, { recursive: true }))
  .map((path) => path.replaceAll('\\', '/'))
  .filter((path) => /^(en|pt-br)\/(?:.*\/)?index\.html$/.test(path))
  .map((path) => path.replace(/index\.html$/, ''))
  .sort();
const escapeXml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

await writeFile(
  new URL('sitemap.xml', output),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((path) => `  <url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`).join('\n')}\n</urlset>\n`,
);
await writeFile(
  new URL('robots.txt', output),
  `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', site).href}\n`,
);
await writeFile(new URL('.nojekyll', output), '');
await sharp(fileURLToPath(new URL('../public/social-card.svg', import.meta.url)))
  .png()
  .toFile(fileURLToPath(new URL('social-card.png', output)));

await writeFile(
  new URL('404.html', output),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found — Henrique Mamprim</title><meta name="robots" content="noindex"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f9faf6;color:#242b23;font-family:system-ui,sans-serif}main{max-width:480px;padding:36px}p{line-height:1.8;color:#687061}h1{font-size:44px;letter-spacing:-2px}a{color:#263923;display:inline-block;margin:12px 22px 0 0;text-underline-offset:5px}small{font-family:monospace}</style></head><body><main><small>HM / 404</small><h1>A little off the path.</h1><p>This page couldn’t be found. You can return to the portfolio below.</p><p lang="pt-BR">Esta página não foi encontrada. Volte ao portfólio por um dos links abaixo.</p><nav aria-label="Portfolio language"><a href="${escapeXml(new URL('en/', site).href)}" lang="en">Portfolio in English ↗</a><a href="${escapeXml(new URL('pt-br/', site).href)}" lang="pt-BR">Portfólio em português ↗</a></nav></main></body></html>`,
);
console.log(`Static assets ready for ${site.href}`);
