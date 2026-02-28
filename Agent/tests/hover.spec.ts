import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Advanced UI', () => {
  test('Mouse Hover Reveal', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const hoverButton = page.locator('#mousehover');
    const topLink = page.locator('.mouse-hover-content >> text=Top');

    // hover to reveal hidden menu
    await hoverButton.hover();
    await expect(topLink).toBeVisible();

    // click revealed link and verify navigation
    await Promise.all([
      page.waitForURL('**#top'),
      topLink.click(),
    ]);
  });
});
