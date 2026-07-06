import { test, expect } from '@playwright/test';

test('baseline smoke test - home page loads and title is visible', async ({ page }) => {
  // Navigate to the root URL
  await page.goto('/');

  // Verify the page loads successfully (e.g., check if title is visible)
  // We expect "Academic TDD Article Manager" to be visible on the page as per AC 2
  await expect(page).toHaveTitle(/Academic TDD Article Manager/);

  // Also check for a visible heading or element with the text
  const heading = page.locator('h1, .title, .header');
  await expect(heading).toContainText('Academic TDD Article Manager');
});
