import { test, expect } from '@playwright/test';

// spec: specs/automation-practice.test.plan.md
// seed: seed.spec.ts

test.describe('Dialogs', () => {
  test.skip(true, 'No prompt control present on this page');
  test('Prompt Handling (if available)', async ({ page }) => {
    // no prompt to interact with
  });
});
