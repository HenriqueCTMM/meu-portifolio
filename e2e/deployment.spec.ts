import { expect, test } from '@playwright/test';
import site from '../site.config.json';
import { normalizeSiteUrl } from '../scripts/site.mjs';

const url = normalizeSiteUrl(process.env['SITE_URL'] || site.url);

test('ships localized HTML and metadata without JavaScript', async ({ request, browser }) => {
  for (const locale of ['en', 'pt-br']) {
    const response = await request.get(`${locale}/`);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain('Henrique Mamprim');
    expect(html).toContain('InduXdata CRM');
    expect(html).toContain('Reservaê');
    expect(html).toContain(`lang="${locale === 'en' ? 'en' : 'pt-BR'}"`);
    expect(html).toContain(new URL(`${locale}/`, url).href);
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(new URL(`${locale}/`, test.info().project.use.baseURL).href);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'InduXdata CRM' })).toBeVisible();
    await context.close();
  }
});

test('serves discovery assets and a genuine static 404', async ({ request }) => {
  const sitemap = await request.get('sitemap.xml');
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain(new URL('pt-br/resume/', url).href);
  expect(await (await request.get('robots.txt')).text()).toContain(
    new URL('sitemap.xml', url).href,
  );
  const image = await request.get('social-card.png');
  expect(image.status()).toBe(200);
  expect(image.headers()['content-type']).toBe('image/png');
  const missing = await request.get('does-not-exist/');
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('Page not found');
});
