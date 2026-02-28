# AutomationPractice Test Plan

## Application Overview

Application: https://rahulshettyacademy.com/AutomationPractice/
Goal: Provide a deterministic, runnable Playwright test plan covering core interactive controls, dialogs, windows/tabs, iframe, hover, tables, resource checks and basic performance checks. Assumptions: tests start from a blank browser state and the base URL is reachable; seed test is `seed.spec.ts`. Prioritization: Smoke (critical controls + dialogs + navigation), Functional (controls and flows), Regression (tables, iframe, windows), Low (images, perf).

## Test Scenarios

### 1. Smoke

**Seed:** `seed.spec.ts`

#### 1.1. Page Load & Main Sections Visible

**File:** `specs/smoke/page-load.spec.ts`

**Steps:**
  1. Navigate to base URL `https://rahulshettyacademy.com/AutomationPractice/`.
    - expect: Main practice container is visible.
    - expect: Critical sections/controls (Radio, Checkbox, Dropdown, Buttons) are present.
  2. Wait for network idle and DOM content loaded.
    - expect: Page load completes within acceptable threshold (env-dependent).

#### 1.2. Radio Buttons

**File:** `specs/smoke/radio-buttons.spec.ts`

**Steps:**
  1. Locate radio button group and click each option in turn.
    - expect: Only the clicked radio is selected each time.
    - expect: `checked` attribute reflects selected state.

#### 1.3. Checkboxes

**File:** `specs/smoke/checkboxes.spec.ts`

**Steps:**
  1. Check each checkbox one-by-one, then uncheck it.
    - expect: Checkbox `checked` state toggles accordingly.
  2. Check multiple checkboxes simultaneously.
    - expect: All selected checkboxes retain their checked state.

### 2. Controls

**Seed:** `seed.spec.ts`

#### 2.1. Static Dropdown Selection

**File:** `specs/controls/static-dropdown.spec.ts`

**Steps:**
  1. Select dropdown options by visible text and by value.
    - expect: Selected option label and underlying value match selection.

#### 2.2. Auto-complete Suggestions

**File:** `specs/controls/autocomplete.spec.ts`

**Steps:**
  1. Type partial text (e.g., 'ind') into autocomplete field.
    - expect: Suggestion list appears with relevant entries.
  2. Select a suggestion by visible text.
    - expect: Input is populated with the chosen value.

#### 2.3. Show/Hide Elements

**File:** `specs/controls/show-hide.spec.ts`

**Steps:**
  1. Click the `Hide` button for the target input.
    - expect: Target input becomes hidden or not visible.
  2. Click the `Show` button.
    - expect: Target input becomes visible and interactive.

### 3. Dialogs

**Seed:** `seed.spec.ts`

#### 3.1. Alerts and Confirms

**File:** `specs/dialogs/alerts-confirm.spec.ts`

**Steps:**
  1. Trigger the simple alert and accept it.
    - expect: Alert text matches expected string.
    - expect: Page continues with no JavaScript errors.
  2. Trigger confirm, accept it, verify page result.
    - expect: Confirm text matches expected string.
    - expect: Page shows acceptance result where applicable.
  3. Trigger confirm, dismiss it, verify page result.
    - expect: Page shows cancellation result where applicable.

#### 3.2. Prompt Handling (if available)

**File:** `specs/dialogs/prompt.spec.ts`

**Steps:**
  1. Trigger a prompt (if present), enter sample text and accept.
    - expect: Prompt text matches expected string.
    - expect: Entered value is reflected in page where expected.

### 4. Windows & IFrame

**Seed:** `seed.spec.ts`

#### 4.1. Open New Tab/Window

**File:** `specs/windows/new-tab.spec.ts`

**Steps:**
  1. Click the link which opens a new tab/window.
    - expect: A new page context is created.
  2. Switch to the new page and verify URL and a known element (e.g., heading).
    - expect: New page URL matches expected domain/path.
    - expect: Expected element is present on new page.
  3. Close new page and ensure original page remains functional.
    - expect: Original page still accepts interactions.

#### 4.2. IFrame Interaction

**File:** `specs/windows/iframe.spec.ts`

**Steps:**
  1. Locate the iframe and switch context into it.
    - expect: Iframe content loads and is accessible.
  2. Interact with an element inside the iframe (e.g., click a button or read text).
    - expect: Interaction succeeds and returns expected result.
  3. Return to main frame and verify outer elements are interactive.
    - expect: Main page interactions continue to work as expected.

### 5. Advanced UI

**Seed:** `seed.spec.ts`

#### 5.1. Mouse Hover Reveal

**File:** `specs/advanced/hover.spec.ts`

**Steps:**
  1. Hover over hover-trigger element.
    - expect: Hidden menu or links become visible.
  2. Click revealed link and verify navigation/behavior.
    - expect: Expected navigation or action occurs.

#### 5.2. Web Table Search & Inspection

**File:** `specs/advanced/table.spec.ts`

**Steps:**
  1. Inspect table rows and assert column headers exist.
    - expect: Expected columns present and non-empty rows found.
  2. Filter/search table for a known value and verify row(s) match.
    - expect: Only matching rows are visible and contain correct data.

### 6. Resources & Performance

**Seed:** `seed.spec.ts`

#### 6.1. Broken Images & Resources

**File:** `specs/resources/broken-images.spec.ts`

**Steps:**
  1. Enumerate images on the page and check `naturalWidth` or request status.
    - expect: All images load successfully or failures are reported.

#### 6.2. Basic Load Timing

**File:** `specs/resources/perf.spec.ts`

**Steps:**
  1. Measure `DOMContentLoaded` and `load` timings for the base URL.
    - expect: Load metrics captured; compare to baseline threshold (configurable).
