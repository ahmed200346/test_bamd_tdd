import { test, expect } from '@playwright/test';

test('baseline smoke test: home page loads', async ({ page }) => {
  // Navigate to the root URL
  await page.goto('/');

  // Verify that the page loads and contains the project title
  // We expect the title to be "Academic TDD Article Manager" as per PRD/UX Design
  await expect(page).toHaveTitle(/Academic TDD Article Manager/);

  // Verify a key element is present to prove it's not just a blank page
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toContainText('Academic TDD Article Manager');
});
