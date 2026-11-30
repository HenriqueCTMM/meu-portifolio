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
    await expect(
      page.locator('.featured-card').getByRole('heading', { name: 'InduXdata CRM' }),
    ).toBeVisible();
    await expect(page.locator('.catalog-card')).toHaveCount(10);
    const integrations = page.getByRole('region', {
      name: locale === 'en' ? 'Data integrations' : 'Integrações de dados',
      exact: true,
    });
    await expect(
      integrations.getByRole('heading', { name: 'Investimentos Diretos' }),
    ).toBeVisible();
    await expect(integrations.getByRole('heading', { name: 'Indústrias Premium' })).toBeVisible();
    await expect(integrations).toContainText('induxdata-backend');
    await expect(integrations).toContainText(
      locale === 'en'
        ? 'I developed the microservices and their integrations.'
        : 'Desenvolvi os microsserviços e suas integrações.',
    );
    const schema = JSON.parse((await page.locator('#profile-schema').textContent())!);
    expect(schema.jobTitle).toBe(
      locale === 'en'
        ? 'Full-Stack Software Engineer | Cloud & DevOps'
        : 'Desenvolvedor Full Stack | Cloud e DevOps',
    );
    expect(schema.sameAs).toContain('https://www.linkedin.com/in/henrique-mamprim-220610247/');
    await expect(page.locator('a[href*="resume"]')).toHaveCount(0);
    await context.close();
  }
});

test('serves discovery assets and a genuine static 404', async ({ request }) => {
  const sitemap = await request.get('sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const sitemapXml = await sitemap.text();
  expect(sitemapXml).toContain(new URL('en/', url).href);
  expect(sitemapXml).toContain(new URL('pt-br/', url).href);
  expect(sitemapXml).not.toContain('/resume/');
  expect(sitemapXml.match(/<loc>/g)).toHaveLength(6);
  for (const path of [
    'en/projects/induxdata/',
    'en/projects/email-campaign-manager/',
    'pt-br/projetos/induxdata/',
    'pt-br/projetos/email-campaign-manager/',
  ]) {
    expect(sitemapXml).toContain(new URL(path, url).href);
  }
  expect(await (await request.get('robots.txt')).text()).toContain(
    new URL('sitemap.xml', url).href,
  );
  const image = await request.get('social-card.png');
  expect(image.status()).toBe(200);
  expect(image.headers()['content-type']).toBe('image/png');
  for (const path of [
    'does-not-exist/',
    'en/resume/',
    'pt-br/resume/',
    'en/resume/index.html',
    'pt-br/resume/index.html',
    'en/projects/reservae/',
    'pt-br/projetos/reservae/',
    'en/projects/unknown/',
  ]) {
    const missing = await request.get(path);
    expect(missing.status(), path).toBe(404);
    expect(await missing.text()).toContain('Page not found');
  }
});
