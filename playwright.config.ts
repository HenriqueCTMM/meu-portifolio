import { defineConfig, devices } from '@playwright/test';
import site from './site.config.json';
import { normalizeSiteUrl } from './scripts/site.mjs';

const base = normalizeSiteUrl(process.env['SITE_URL'] || site.url).pathname;
const url = `http://127.0.0.1:4173${base}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: url,
    colorScheme: 'light',
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } },
    },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npm run preview -- --port 4173 --base "${base}"`,
    url,
    reuseExistingServer: !process.env['CI'],
    timeout: 30_000,
  },
});
