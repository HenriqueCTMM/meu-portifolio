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
  await expect(page.locator('.featured-card[data-project="reservae"]')).toContainText(
    'A restaurant reservation project',
  );
  await expect(
    page
      .locator('.featured-card[data-project="email"]')
      .getByRole('link', { name: 'Frontend source' }),
  ).toHaveAttribute('href', 'https://github.com/HenriqueCTMM/disparador-email');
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

test('switches between the localized portfolio routes', async ({ page }) => {
  await page.goto('en/');
  await page
    .getByRole('navigation', { name: 'Choose language' })
    .getByRole('link', { name: 'PT', exact: true })
    .click();
  await expect(page).toHaveURL(/\/pt-br\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('até a nuvem.');
  await expect(page).toHaveTitle(/Full Stack/);
  await page
    .getByRole('navigation', { name: 'Escolher idioma' })
    .getByRole('link', { name: 'EN', exact: true })
    .click();
  await expect(page).toHaveURL(/\/en\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(/Full-Stack Engineer/);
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
  await page
    .getByRole('navigation', { name: 'Choose language' })
    .getByRole('link', { name: 'PT', exact: true })
    .click();
  await expect(page).toHaveURL(/\/pt-br\/?$/);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Ativar tema claro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('filters the complete project catalogue', async ({ page }) => {
  for (const locale of ['en', 'pt-br']) {
    const english = locale === 'en';
    await page.goto(`${locale}/`);
    await expect(page.locator('.catalog-card')).toHaveCount(10);
    await expect(page.locator('.catalog > .catalog-heading')).not.toContainText(
      /\b\d+\s+(?:projects?|projetos?)\b/i,
    );
    await expect(page.getByRole('heading', { name: /^(DoeFácil|Tic-Tac-Toe)$/ })).toHaveCount(0);
    const bvmi = page.locator('[data-project="bvmi"]');
    await expect(bvmi).toContainText(english ? 'custom-built theme' : 'tema próprio');
    await expect(bvmi).toContainText(english ? 'news sitemaps' : 'sitemaps de notícias');
    await expect(
      bvmi
        .getByRole('list', { name: english ? 'Technologies' : 'Tecnologias' })
        .getByRole('listitem'),
    ).toHaveText(['WordPress', 'PHP']);

    const filters = [
      {
        label: english ? 'Web applications' : 'Aplicações web',
        projects: ['InduXdata', 'Email Campaign Manager', 'Reservaê', 'Roteirum'],
      },
      {
        label: english ? 'Websites & CMS' : 'Sites e CMS',
        projects: ['CityCorp', 'BVMI'],
      },
      {
        label: english ? 'Desktop applications' : 'Aplicações desktop',
        projects: ['ZenCodeERP'],
      },
      {
        label: english ? 'Data & automation' : 'Dados e automação',
        projects: ['Futures Grid Analyzer', 'Licensing Data Crawler'],
      },
      {
        label: english ? 'Infrastructure' : 'Infraestrutura',
        projects: ['SearXNG Deployment Lab'],
      },
    ];
    for (const filter of filters) {
      const toggle = page.getByRole('radio', { name: filter.label, exact: true });
      await toggle.click();
      await expect(toggle).toBeChecked();
      await expect(page.locator('.catalog-card h4')).toHaveText(filter.projects);
    }
    await page
      .getByRole('radio', { name: english ? 'All projects' : 'Todos os projetos', exact: true })
      .click();
    await expect(page.locator('.catalog-card')).toHaveCount(10);

    const frontendSource = english ? 'Frontend source' : 'Código do frontend';
    const viewOnGitHub = english ? 'View on GitHub' : 'Ver no GitHub';
    for (const [projectId, label, repo] of [
      ['email', frontendSource, 'HenriqueCTMM/disparador-email'],
      [
        'reservae',
        english ? 'Current version on GitHub' : 'Versão atual no GitHub',
        'HenriqueCTMM/reservae',
      ],
      ['market-tools', viewOnGitHub, 'HenriqueCTMM/Futures-Grid-Analyzer'],
      ['roteirum', frontendSource, 'lucasrubo/Roteirum'],
      ['zencode', viewOnGitHub, 'VictorHugoGutierrez/ZenCodeERP'],
    ]) {
      const link = page
        .locator(`.catalog-card[data-project="${projectId}"]`)
        .getByRole('link', { name: label, exact: true });
      await expect(link).toHaveAttribute('href', `https://github.com/${repo}`);
    }
  }
});

test('provides keyboard skip navigation and working section links', async ({ page, isMobile }) => {
  await page.goto('en/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  for (const [projectId, projectName] of [
    ['induxdata', 'InduXdata'],
    ['email', 'Email Campaign Manager'],
    ['reservae', 'Reservaê'],
  ]) {
    await page.getByRole('link', { name: `Explore the backend ${projectName}` }).click();
    await expect(page).toHaveURL(new RegExp(`#backend-${projectId}$`));
    await expect(
      page.getByRole('heading', { name: `Backend for ${projectName}`, exact: true }),
    ).toBeInViewport();
  }
  if (isMobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.getByRole('menuitem', { name: 'Contact', exact: true }).click();
  } else {
    await page.getByRole('banner').getByRole('link', { name: 'Get in touch', exact: true }).click();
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

test('provides direct contact in both languages', async ({ page }) => {
  for (const locale of ['en', 'pt-br']) {
    const english = locale === 'en';
    await page.goto(`${locale}/`);
    for (const selector of ['.hero-actions', '.experience-intro']) {
      await page
        .locator(selector)
        .getByRole('link', { name: english ? 'Get in touch' : 'Entrar em contato', exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/?#contact$`));
      await expect(page.locator('#contact-title')).toBeInViewport();
    }
    const linkedin = page.getByRole('link', {
      name: english ? 'Let’s talk on LinkedIn' : 'Conversar no LinkedIn',
      exact: true,
    });
    await expect(linkedin).toBeInViewport();
    await expect(linkedin).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/henrique-mamprim-220610247/',
    );
    await expect(linkedin).toHaveAttribute('target', '_blank');
    await expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(page.locator('.contact-links a')).toHaveAttribute(
      'href',
      'https://github.com/HenriqueCTMM',
    );
    await expect(page.locator('a[href*="resume"], a[href^="mailto:"]')).toHaveCount(0);
    await expect(page.locator('.contact-placeholder')).toHaveCount(0);
  }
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
