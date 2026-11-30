import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import site from '../site.config.json';
import { normalizeSiteUrl } from '../scripts/site.mjs';

const publicUrl = normalizeSiteUrl(process.env['SITE_URL'] || site.url);
const projects = [
  { id: 'induxdata', slug: 'induxdata', name: 'InduXdata CRM', backend: 'induxdata-backend' },
  {
    id: 'email',
    slug: 'email-campaign-manager',
    name: 'Email Campaign Manager',
    backend: 'project-photon',
  },
];

for (const locale of ['en', 'pt-br']) {
  const english = locale === 'en';
  const segment = english ? 'projects' : 'projetos';
  const detailsLabel = english ? 'View details' : 'Ver detalhes';
  const backLabel = english ? 'Back to projects' : 'Voltar aos projetos';

  test(`opens details for only the two selected projects from both card groups in ${locale}`, async ({
    page,
  }) => {
    await page.goto(`${locale}/`);
    for (const group of ['.featured-card', '.catalog-card']) {
      await expect(
        page.locator(group).getByRole('link', { name: new RegExp(`^${detailsLabel}:`) }),
      ).toHaveCount(2);
      await expect(
        page
          .locator(`${group}[data-project="reservae"]`)
          .getByRole('link', { name: new RegExp(`^${detailsLabel}`) }),
      ).toHaveCount(0);
    }
    for (const [index, project] of projects.entries()) {
      const group = index === 0 ? '.featured-card' : '.catalog-card';
      await page
        .locator(`${group}[data-project="${project.id}"]`)
        .getByRole('link', { name: `${detailsLabel}: ${project.name}`, exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/${segment}/${project.slug}/?$`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.name);
      await expect(page.locator('.case-study')).toContainText(project.backend);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        new URL(`${locale}/${segment}/${project.slug}/`, publicUrl).href,
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
        'content',
        new RegExp(project.name),
      );
      await expect(page).toHaveTitle(new RegExp(project.name));
      await page.locator('.case-back').getByText(backLabel, { exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/?#projects$`));
      await expect(page.locator('#projects-title')).toBeInViewport();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        new URL(`${locale}/`, publicUrl).href,
      );
    }
  });

  for (const project of projects) {
    test(`keeps ${project.id} details readable and responsive in ${locale}`, async ({
      page,
    }, testInfo) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(`${locale}/${segment}/${project.slug}/`);
      for (const theme of ['light', 'dark']) {
        if (theme === 'dark') await page.locator('.theme-button').click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await expect(page.locator('html')).toHaveCSS('color-scheme', theme);
        // Let the theme reach a painted frame before axe samples foreground/background colors.
        await page.evaluate(
          () =>
            new Promise<void>((resolve) =>
              requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
            ),
        );
        const result = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(result.violations, JSON.stringify(result.violations, null, 2)).toEqual([]);
        const contrast = await new AxeBuilder({ page })
          .withRules(['color-contrast-enhanced'])
          .analyze();
        expect(contrast.violations, JSON.stringify(contrast.violations, null, 2)).toEqual([]);
        const smallText = await page.locator('main').evaluate((main) =>
          [...main.querySelectorAll<HTMLElement>('*')]
            .filter(
              (element) =>
                element.getClientRects().length > 0 &&
                [...element.childNodes].some(
                  (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
                ),
            )
            .filter((element) => parseFloat(getComputedStyle(element).fontSize) < 14)
            .map((element) => element.textContent?.trim()),
        );
        expect(smallText).toEqual([]);
        if (locale === 'pt-br') {
          await page.screenshot({
            path: testInfo.outputPath(`details-${theme}.png`),
            fullPage: true,
            animations: 'disabled',
          });
        }
      }
      for (const width of [320, 768, 1440]) {
        await page.setViewportSize({ width, height: 950 });
        await expect
          .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
          .toBe(true);
      }
      expect(errors).toEqual([]);
    });
  }
}

test('preserves the project and theme across languages and connects the case studies to contact', async ({
  page,
}) => {
  await page.goto('en/projects/induxdata/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute('href', `${publicUrl.pathname}en/projects/induxdata#main`);
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page
    .getByRole('navigation', { name: 'Choose language' })
    .getByRole('link', { name: 'PT', exact: true })
    .click();
  await expect(page).toHaveURL(/\/pt-br\/projetos\/induxdata\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('InduXdata CRM');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page
    .getByRole('navigation', { name: 'Conheça o outro estudo de caso' })
    .getByRole('link', { name: 'Email Campaign Manager', exact: true })
    .click();
  await expect(page).toHaveURL(/\/pt-br\/projetos\/email-campaign-manager\/?$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Email Campaign Manager');
  await page
    .getByRole('navigation', { name: 'Escolher idioma' })
    .getByRole('link', { name: 'EN', exact: true })
    .click();
  await expect(page).toHaveURL(/\/en\/projects\/email-campaign-manager\/?$/);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('link', { name: 'Frontend source', exact: true })).toHaveAttribute(
    'href',
    'https://github.com/HenriqueCTMM/disparador-email',
  );
  await page.getByRole('link', { name: 'Back to top', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/projects\/email-campaign-manager\/?#top$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  await page.getByRole('link', { name: 'Talk about a project', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/?#contact$/);
  await expect(page.locator('#contact-title')).toBeInViewport();
});

test('prerenders all four case study pages and their localized metadata without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const project of projects) {
    for (const locale of ['en', 'pt-br']) {
      const segment = locale === 'en' ? 'projects' : 'projetos';
      const path = `${locale}/${segment}/${project.slug}/`;
      const response = await page.goto(new URL(path, test.info().project.use.baseURL).href);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.name);
      await expect(page.locator('.case-study article > section')).toHaveCount(5);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        new URL(path, publicUrl).href,
      );
      for (const [language, hrefLang, section] of [
        ['en', 'en', 'projects'],
        ['pt-br', 'pt-BR', 'projetos'],
      ]) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${hrefLang}"]`)).toHaveAttribute(
          'href',
          new URL(`${language}/${section}/${project.slug}/`, publicUrl).href,
        );
      }
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        new URL(path, publicUrl).href,
      );
      const alternateLanguage = locale === 'en' ? 'pt-br/projetos' : 'en/projects';
      await page
        .locator('.language-switch')
        .getByRole('link', { name: locale === 'en' ? 'PT' : 'EN', exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/${alternateLanguage}/${project.slug}/?$`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.name);
    }
  }
  await context.close();
});
