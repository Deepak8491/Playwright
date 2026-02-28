import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Controls', () => {
  test('Static Dropdown Selection', async ({ page }) => {
    // Open practice page for static dropdown
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const dropdown = page.locator('#dropdown-class-example');

    // select by visible text and verify value
    await dropdown.selectOption({ label: 'Option2' });
    await expect(dropdown).toHaveValue('option2');

    // select by underlying value directly and verify label
    await dropdown.selectOption('option3');
    await expect(dropdown.locator('option:checked')).toHaveText('Option3');
  });
});
