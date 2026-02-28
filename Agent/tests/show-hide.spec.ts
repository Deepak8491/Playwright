import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Controls', () => {
  test('Show/Hide Elements', async ({ page }) => {
    // Load page for show/hide elements
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const input = page.locator('#displayed-text');
    const hideBtn = page.locator('#hide-textbox');
    const showBtn = page.locator('#show-textbox');

    // hide the input and verify it's not visible
    await hideBtn.click();
    await expect(input).toBeHidden();

    // show the input again and verify visibility and interactivity
    await showBtn.click();
    await expect(input).toBeVisible();
    await input.fill('testing');
    await expect(input).toHaveValue('testing');
  });
});
