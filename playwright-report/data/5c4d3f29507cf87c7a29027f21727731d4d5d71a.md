# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke.spec.ts >> baseline smoke test: home page loads
- Location: src\tests\e2e\smoke.spec.ts:3:5

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected pattern: /Academic TDD Article Manager/
Received string:  ""
Timeout: 5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    14 × unexpected value ""

```

```yaml
- navigation:
  - button "previous" [disabled]:
    - img "previous"
  - text: 1/1
  - button "next" [disabled]:
    - img "next"
- img
- img
- text: Next.js 16.2.10 Turbopack
- img
- dialog "Build Error":
  - text: Build Error
  - button "Copy Error Info":
    - img
  - button "No related documentation found" [disabled]:
    - img
  - button "Attach Node.js inspector":
    - img
  - text: Error evaluating Node.js code
  - img
  - text: ./Desktop/TDD/test_bamd_tdd/src/app/globals.css
  - button "Open in editor":
    - img
  - text: "Error evaluating Node.js code Error: It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin. The PostCSS plugin has moved to a separate package, so to continue using Tailwind CSS with PostCSS you'll need to install `@tailwindcss/postcss` and update your PostCSS configuration. [at ft (C:\\Users\\user\\Desktop\\TDD\\test_bamd_tdd\\node_modules\\tailwindcss\\dist\\lib.js:38:1643)] [at <anonymous> (turbopack:///[turbopack-node]/transforms/postcss.ts:56:14)] [at <anonymous>] [at Module.init (turbopack:///[turbopack-node]/transforms/postcss.ts:43:33)] [at run (turbopack:///[turbopack-node]/child_process/evaluate.ts:74:20)] [at process.processTicksAndRejections (node:internal/process/task_queues:105:5)] Import trace: Client Component Browser: ./Desktop/TDD/test_bamd_tdd/src/app/globals.css [Client Component Browser] ./Desktop/TDD/test_bamd_tdd/src/app/layout.tsx [Server Component]"
- button "Open Next.js Dev Tools":
  - img
- button "Open issues overlay": 1 Issue
- alert
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('baseline smoke test: home page loads', async ({ page }) => {
  4  |   // Navigate to the root URL
  5  |   await page.goto('/');
  6  | 
  7  |   // Verify that the page loads and contains the project title
  8  |   // We expect the title to be "Academic TDD Article Manager" as per PRD/UX Design
> 9  |   await expect(page).toHaveTitle(/Academic TDD Article Manager/);
     |                      ^ Error: expect(page).toHaveTitle(expected) failed
  10 | 
  11 |   // Verify a key element is present to prove it's not just a blank page
  12 |   const heading = page.getByRole('heading', { level: 1 });
  13 |   await expect(heading).toContainText('Academic TDD Article Manager');
  14 | });
  15 | 
```