import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Resources & Performance', () => {
  test('Basic Load Timing', async ({ page }) => {
    // navigate to capture timing
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    const timing = await page.evaluate(() => {
      const [nav] = performance.getEntriesByType('navigation');
      return {
        domContentLoaded: nav.domContentLoadedEventEnd,
        loadEvent: nav.loadEventEnd,
      };
    });

    // simple thresholds - adjust as needed via environment/configuration
    // relaxed thresholds due to variability in environment
    expect(timing.domContentLoaded).toBeLessThan(5000);
    expect(timing.loadEvent).toBeLessThan(10000);
  });
});
