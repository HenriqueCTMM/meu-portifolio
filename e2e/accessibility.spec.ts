import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('keeps keyboard focus visible on the contact panel in dark mode', async ({ page }) => {
  await page.goto('en/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.getByRole('link', { name: 'Find me on GitHub' }).focus();
  await page.keyboard.press('Tab');
  const resumeLink = page.locator('.contact-links a');
  await expect(resumeLink).toBeFocused();
  const contrast = await resumeLink.evaluate((element) => {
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
    await page.goto(`${locale}/resume/`);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(result.violations, JSON.stringify(result.violations, null, 2)).toEqual([]);
  });
}
