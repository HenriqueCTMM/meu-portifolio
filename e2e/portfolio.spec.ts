import { expect, test } from '@playwright/test';

test('opens in English with real project links and no runtime errors', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('./');
  await expect(page).toHaveURL(/\/en\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('to the cloud.');
  await expect(page.locator('.featured-card')).toHaveCount(3);
  await expect(page.locator('[data-project="reservae"]')).toContainText(
    'University extension project',
  );
  await expect(page.getByRole('link', { name: 'Frontend source' })).toHaveAttribute(
    'href',
    'https://github.com/HenriqueCTMM/disparador-email',
  );
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'cnpj-data-pipeline', exact: true })).toHaveCount(
    0,
  );
  await page.screenshot({
    path: testInfo.outputPath('portfolio-light.png'),
    fullPage: true,
    animations: 'disabled',
  });
  expect(errors).toEqual([]);
});

test('switches language and keeps the résumé route', async ({ page }) => {
  await page.goto('en/');
  await page
    .getByRole('navigation', { name: 'Choose language' })
    .getByRole('link', { name: 'PT', exact: true })
    .click();
  await expect(page).toHaveURL(/\/pt-br\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('até a nuvem.');
  await expect(page).toHaveTitle(/Full Stack/);
  await page.getByRole('link', { name: 'Ver currículo', exact: true }).first().click();
  await expect(page).toHaveURL(/\/pt-br\/resume\/?$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Henrique Mamprim');
  await page
    .getByRole('navigation', { name: 'Escolher idioma' })
    .getByRole('link', { name: 'EN', exact: true })
    .click();
  await expect(page).toHaveURL(/\/en\/resume\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(/^Résumé/);
});

test('persists theme across reloads and routes', async ({ page }, testInfo) => {
  await page.goto('en/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
  await page.screenshot({
    path: testInfo.outputPath('portfolio-dark.png'),
    fullPage: true,
    animations: 'disabled',
  });
  await page.getByRole('link', { name: 'View résumé', exact: true }).first().click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('filters the complementary catalogue', async ({ page }) => {
  await page.goto('en/');
  await expect(page.locator('.catalog-card')).toHaveCount(8);
  await page.getByRole('radio', { name: 'Academic', exact: true }).click();
  await expect(page.locator('.catalog-card')).toHaveCount(2);
  await expect(page.locator('.catalog')).toContainText('DoeFácil');
  await page.getByRole('radio', { name: 'Cloud labs', exact: true }).click();
  await expect(page.locator('.catalog-card')).toHaveCount(1);
  await expect(page.locator('.catalog')).toContainText('SearXNG Deployment Lab');
  await page.getByRole('radio', { name: 'All projects', exact: true }).click();
  await expect(page.locator('.catalog-card')).toHaveCount(8);
});

test('provides keyboard skip navigation and working section links', async ({ page, isMobile }) => {
  await page.goto('en/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  if (isMobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.getByRole('menuitem', { name: 'Contact', exact: true }).click();
  } else {
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Contact', exact: true })
      .click();
  }
  await expect(page).toHaveURL(/#contact$/);
  await expect(
    page.getByRole('heading', { name: 'Let’s build something useful.' }),
  ).toBeInViewport();
});

test('works when browser storage is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error('Storage blocked');
    };
    Storage.prototype.setItem = () => {
      throw new Error('Storage blocked');
    };
  });
  await page.goto('en/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('renders the résumé for printing, including from dark mode', async ({ page }, testInfo) => {
  await page.goto('en/resume/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset['printed'] = 'true';
    };
  });
  await page.getByRole('button', { name: 'Print / Save as PDF' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-printed', 'true');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.site-header')).toBeHidden();
  await expect(page.locator('.resume-toolbar')).toBeHidden();
  await expect(page.locator('.resume-paper')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await page.screenshot({ path: testInfo.outputPath('resume-print.png'), fullPage: true });
  const pdf = await page.pdf({
    path: testInfo.outputPath('resume.pdf'),
    format: 'A4',
    preferCSSPageSize: true,
  });
  expect(pdf.subarray(0, 4).toString()).toBe('%PDF');
  expect(pdf.length).toBeGreaterThan(10_000);
});

test('avoids horizontal overflow at small and large widths in both languages', async ({ page }) => {
  for (const language of ['en', 'pt-br']) {
    await page.goto(`${language}/`);
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 950 });
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
        .toBe(true);
    }
  }
});
