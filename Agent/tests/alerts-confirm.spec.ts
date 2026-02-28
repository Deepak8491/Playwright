import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Dialogs', () => {
  test('Alerts and Confirms', async ({ page }) => {
    // Navigate to the page containing alerts/confirms
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // 1. Trigger the simple alert and accept it.
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('Hello , share this practice page and share your knowledge');
      await dialog.accept();
    });
    await page.click('#alertbtn');

    // 2. Trigger confirm, accept it
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('Hello , Are you sure you want to confirm?');
      await dialog.accept();
    });
    await page.click('#confirmbtn');

    // 3. Trigger confirm and dismiss it
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('Hello , Are you sure you want to confirm?');
      await dialog.dismiss();
    });
    await page.click('#confirmbtn');
  });
});
