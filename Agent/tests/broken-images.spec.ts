import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Resources & Performance', () => {
  test('Broken Images & Resources', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/', { timeout: 60000 });

    const images = page.locator('img');
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const width = await img.evaluate(el => el.naturalWidth);
      expect(width).toBeGreaterThan(0);
    }
  });
});
