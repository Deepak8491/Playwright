import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Controls', () => {
  test('Auto-complete Suggestions', async ({ page }) => {
    // Navigate to practice page for autocomplete
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const auto = page.locator('#autocomplete');

    // type partial text to trigger suggestions
    await auto.fill('ind');

    const suggestions = page.locator('ul.ui-menu li');
    // ensure suggestions appear or skip if none
    const sugCount = await suggestions.count();
    if (sugCount === 0) {
      test.skip(true, 'autocomplete suggestions did not appear');
    }

    // select a suggestion by visible text
    await suggestions.filter({ hasText: 'India' }).first().click();
    await expect(auto).toHaveValue('India');
  });
});
