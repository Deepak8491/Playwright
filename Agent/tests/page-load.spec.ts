import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Smoke', () => {
  test('Page Load & Main Sections Visible', async ({ page }) => {
    // Navigate to the base URL
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // Verify main practice container visible by checking heading
    await expect(page.getByText('Practice Page')).toBeVisible();

    // Verify radio option present
    await expect(page.getByText('Radio1')).toBeVisible();

    // Verify checkbox example present (specific label)
    await expect(page.locator('#checkbox-example label', { hasText: 'Option1' })).toBeVisible();

    // Verify dropdown section present
    await expect(page.getByText('Dropdown Example')).toBeVisible();

    // Wait briefly for network idle and DOM content loaded
    await new Promise(f => setTimeout(f, 1 * 1000));
  });
});
