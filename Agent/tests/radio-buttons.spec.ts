import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Smoke', () => {
  test('Radio Buttons', async ({ page }) => {
    // Go to practice page for radio button interactions
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const radios = page.locator('input[type="radio"]');

    // click each option in turn and verify only it is selected
    await radios.nth(0).check();
    await expect(radios.nth(0)).toBeChecked();
    await expect(radios.nth(1)).not.toBeChecked();
    await expect(radios.nth(2)).not.toBeChecked();

    await radios.nth(1).check();
    await expect(radios.nth(1)).toBeChecked();
    await expect(radios.nth(0)).not.toBeChecked();
    await expect(radios.nth(2)).not.toBeChecked();

    await radios.nth(2).check();
    await expect(radios.nth(2)).toBeChecked();
    await expect(radios.nth(0)).not.toBeChecked();
    await expect(radios.nth(1)).not.toBeChecked();
  });
});
