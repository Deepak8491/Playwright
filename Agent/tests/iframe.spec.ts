import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Windows & IFrame', () => {
  test('IFrame Interaction', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // locate the iframe by its URL pattern
    const frame = page.frame({ url: /legacy\.rahulshettyacademy\.com/ });
    expect(frame).not.toBeNull();

    // interact with element inside iframe
    await expect(frame.locator('text=An Academy to Learn Earn & Shine')).toBeVisible();

    // return to main frame and verify outer interactions still work
    await expect(page.locator('text=Practice Page')).toBeVisible();
    await page.click('#alertbtn');
    page.once('dialog', d => d.accept());
  });
});
