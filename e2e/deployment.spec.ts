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
    expect(html).toContain('InduXdata');
    expect(html).toContain(
      locale === 'en' ? 'Brazil’s industrial market' : 'mercado industrial brasileiro',
    );
    expect(html).toContain('Reservaê');
    expect(html).toContain(`lang="${locale === 'en' ? 'en' : 'pt-BR'}"`);
    expect(html).toContain(new URL(`${locale}/`, url).href);
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(new URL(`${locale}/`, test.info().project.use.baseURL).href);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(
      page.locator('.featured-card').getByRole('heading', { name: 'InduXdata', exact: true }),
    ).toBeVisible();
    const reservae = page.locator('.featured-card[data-project="reservae"]');
    await expect(reservae).toContainText(
      locale === 'en' ? 'The original version uses Firebase.' : 'A versão original usa Firebase.',
    );
    const reservaeBackend = page.locator('#backend-reservae');
    await expect(reservaeBackend).toContainText(
      locale === 'en' ? 'a custom API' : 'uma API própria',
    );
    await expect(
      reservaeBackend.getByRole('link', {
        name: locale === 'en' ? 'Current version on GitHub' : 'Versão atual no GitHub',
      }),
    ).toHaveAttribute('href', 'https://github.com/HenriqueCTMM/reservae');
    await expect(page.locator('.catalog-card')).toHaveCount(10);
    const integrations = page.getByRole('region', {
      name: locale === 'en' ? 'Data integrations' : 'Integrações de dados',
      exact: true,
    });
    await expect(integrations).toContainText(
      locale === 'en'
        ? 'looking up and enriching company records'
        : 'consulta e enriquecimento de dados empresariais',
    );
    const experience = page.locator('#experience');
    await expect(
      experience.getByRole('heading', { name: 'CityCorp - Gestão em Vendas Industriais' }),
    ).toBeVisible();
    await expect(experience.getByRole('heading', { level: 4 })).toHaveText([
      'Senior Full Stack Software Engineer',
      'Full Stack Software Engineer',
      'Junior Developer',
    ]);
    await expect(experience.locator('.experience-period')).toHaveText([
      locale === 'en' ? 'Jul 2024 — Present' : 'Jul 2024 — Atual',
      'Nov 2020 — Nov 2023',
      'Jul 2017 — 2020',
    ]);
    await expect(experience.locator('.experience-role').first()).toContainText(
      locale === 'en'
        ? 'Asynchronous processing with Redis and BullMQ.'
        : 'Processamento assíncrono com Redis e BullMQ.',
    );
    const schema = JSON.parse((await page.locator('#profile-schema').textContent())!);
    expect(schema.jobTitle).toBe(
      locale === 'en'
        ? 'Full-Stack Software Engineer | Cloud & DevOps'
        : 'Desenvolvedor Full Stack | Cloud e DevOps',
    );
    expect(schema.sameAs).toContain('https://www.linkedin.com/in/henrique-mamprim-220610247/');
    await expect(page.locator('a[href*="resume"]')).toHaveCount(0);
    await expect(
      page.getByRole('link', { name: locale === 'en' ? /^View details\b/ : /^Ver detalhes\b/ }),
    ).toHaveCount(0);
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
  expect(sitemapXml.match(/<loc>/g)).toHaveLength(2);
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
    'en/projects/induxdata/',
    'en/projects/email-campaign-manager/',
    'pt-br/projetos/induxdata/',
    'pt-br/projetos/email-campaign-manager/',
  ]) {
    const missing = await request.get(path);
    expect(missing.status(), path).toBe(404);
    expect(await missing.text()).toContain('Page not found');
  }
});
