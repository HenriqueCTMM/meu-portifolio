import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('keeps keyboard focus visible on the contact panel in dark mode', async ({ page }) => {
  await page.goto('en/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.getByRole('link', { name: 'Let’s talk on LinkedIn' }).focus();
  await page.keyboard.press('Tab');
  const githubLink = page.locator('.contact-links a');
  await expect(githubLink).toBeFocused();
  const contrast = await githubLink.evaluate((element) => {
    const luminance = (color: string) => {
      const channels = color
        .match(/\d+/g)!
        .slice(0, 3)
        .map(Number)
        .map((value) => {
          const channel = value / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    const foreground = luminance(getComputedStyle(element).outlineColor);
    const background = luminance(
      getComputedStyle(element.closest('.contact-panel')!).backgroundColor,
    );
    return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
  });
  expect(contrast).toBeGreaterThanOrEqual(3);
});

for (const locale of ['en', 'pt-br']) {
  test(`keeps supporting text readable in ${locale}`, async ({ page }) => {
    await page.goto(`${locale}/`);
    for (const theme of ['light', 'dark']) {
      if (theme === 'dark') await page.locator('.theme-button').click();
      const smallText = await page.locator('header, main, footer').evaluateAll((regions) =>
        regions.flatMap((region) =>
          [...region.querySelectorAll<HTMLElement>('*')]
            .filter(
              (element) =>
                element.getClientRects().length > 0 &&
                [...element.childNodes].some(
                  (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
                ) &&
                parseFloat(getComputedStyle(element).fontSize) < 14,
            )
            .map((element) => ({
              text: element.textContent?.trim(),
              size: getComputedStyle(element).fontSize,
            })),
        ),
      );
      expect(smallText, `${locale} / ${theme}: supporting text must be at least 14px`).toEqual([]);
      const contrast = await new AxeBuilder({ page })
        .withRules(['color-contrast-enhanced'])
        .analyze();
      expect(contrast.violations, JSON.stringify(contrast.violations, null, 2)).toEqual([]);
    }
  });

  test(`has no automated WCAG A/AA violations in ${locale}`, async ({ page }) => {
    await page.goto(`${locale}/`);
    await expect(page.locator('.featured-card')).toHaveCount(3);
    for (const theme of ['light', 'dark']) {
      if (theme === 'dark') await page.locator('.theme-button').click();
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(result.violations, JSON.stringify(result.violations, null, 2)).toEqual([]);
    }
  });
}
