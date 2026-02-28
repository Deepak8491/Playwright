import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Advanced UI', () => {
  test('Web Table Search & Inspection', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const table = page.locator('table').first();
    const headerCells = table.locator('th');
    await expect(headerCells.nth(0)).toHaveText(/Instructor/i);
    await expect(headerCells.nth(1)).toHaveText(/Course/i);
    await expect(headerCells.nth(2)).toHaveText(/Price/i);

    // ensure there is more than header row
    const rowCount = await table.locator('tr').count();
    expect(rowCount).toBeGreaterThan(1);

    // search for a known value in the table rows
    const searchString = 'Learn SQL';
    const matchingRows = table.locator('tr', { hasText: searchString });
    expect(await matchingRows.count()).toBeGreaterThan(0);
    await expect(matchingRows.first()).toContainText(searchString);
  });
});
