import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Windows & IFrame', () => {
  test('Open New Tab/Window', async ({ page, context }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // click link which opens a new tab and capture the new page
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href="https://www.qaclickacademy.com"]'),
    ]);

    await newPage.waitForLoadState();
    expect(newPage.url()).toContain('qaclickacademy.com');

    // verify a known text element on the new page
    await expect(newPage.locator('text=Leaders in Automation testing')).toBeVisible();

    // close new page and ensure original remains functional
    await newPage.close();
    await expect(page.locator('text=Practice Page')).toBeVisible();
    // try interacting with original page
    // handle the alert to avoid interruption
    page.once('dialog', d => d.accept());
    await page.click('#alertbtn');
  });
});
