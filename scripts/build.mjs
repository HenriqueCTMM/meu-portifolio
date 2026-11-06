import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { normalizeSiteUrl } from './site.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const config = JSON.parse(readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'));
const site = normalizeSiteUrl(process.env['SITE_URL'] || config.url);
const baseHref = process.argv.includes('--pages') ? site.pathname : '/';

const result = spawnSync(
  process.execPath,
  [
    'node_modules/@angular/cli/bin/ng.js',
    'build',
    '--base-href',
    baseHref,
    '--define',
    `__SITE_URL__=${JSON.stringify(site.href)}`,
  ],
  { cwd: root, stdio: 'inherit' },
);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
process.env['SITE_URL'] = site.href;
await import('./postbuild.mjs');
