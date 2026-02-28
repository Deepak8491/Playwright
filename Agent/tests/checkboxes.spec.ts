import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Smoke', () => {
  test('Checkboxes', async ({ page }) => {
    // Load page for checkbox scenario
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const checkboxes = page.locator('input[type="checkbox"]');

    // check and uncheck each checkbox individually
    await checkboxes.nth(0).check();
    await expect(checkboxes.nth(0)).toBeChecked();
    await checkboxes.nth(0).uncheck();
    await expect(checkboxes.nth(0)).not.toBeChecked();

    // check multiple checkboxes simultaneously
    await checkboxes.nth(0).check();
    await checkboxes.nth(2).check();
    await expect(checkboxes.nth(0)).toBeChecked();
    await expect(checkboxes.nth(2)).toBeChecked();
  });
});
