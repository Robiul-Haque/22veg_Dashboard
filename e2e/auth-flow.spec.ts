import { test, expect } from '@playwright/test';

test.describe('End-to-End Role-Based Authentication & Route Protection Suite', () => {
  test.beforeEach(async ({ context }) => {
    // Clear cookies & storage
    await context.clearCookies();
  });

  test('1. Unauthenticated users cannot access Venue or Supplier dashboards', async ({ page }) => {
    // Attempt to access Venue Dashboard
    await page.goto('/dashboard/venue');
    await expect(page).toHaveURL(/\/login/);

    // Attempt to access Supplier Dashboard
    await page.goto('/dashboard/supplier');
    await expect(page).toHaveURL(/\/login/);
  });

  test('2. Venue user logs in and can only access Venue dashboard', async ({ page }) => {
    await page.goto('/login');

    // Fill in Venue credentials
    await page.locator('input[type="email"], input[name="email"]').fill('sarah@greenvalley.co.uk');
    await page.locator('input[type="password"], input[name="password"]').fill('Password@123');
    
    // Submit login
    await page.locator('button[type="submit"]').click();

    // Verify redirected to Venue Dashboard
    await expect(page).toHaveURL(/\/dashboard\/venue/, { timeout: 10000 });

    // Attempt unauthorized access to Supplier Dashboard
    await page.goto('/dashboard/supplier');
    // Should be guarded and redirected back to Venue Dashboard
    await expect(page).toHaveURL(/\/dashboard\/venue/);
  });

  test('3. Supplier user logs in and can only access Supplier dashboard', async ({ page }) => {
    await page.goto('/login?role=supplier');

    // Fill in Supplier credentials
    await page.locator('input[type="email"], input[name="email"]').fill('tom@kentvegbox.co.uk');
    await page.locator('input[type="password"], input[name="password"]').fill('Password@123');
    
    // Submit login
    await page.locator('button[type="submit"]').click();

    // Verify redirected to Supplier Dashboard
    await expect(page).toHaveURL(/\/dashboard\/supplier/, { timeout: 10000 });

    // Attempt unauthorized access to Venue Dashboard
    await page.goto('/dashboard/venue');
    // Should be guarded and redirected back to Supplier Dashboard
    await expect(page).toHaveURL(/\/dashboard\/supplier/);
  });

  test('4. Already logged in user visiting /login gets redirected to their dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[type="email"], input[name="email"]').fill('sarah@greenvalley.co.uk');
    await page.locator('input[type="password"], input[name="password"]').fill('Password@123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/dashboard\/venue/, { timeout: 10000 });

    // Try navigating to login again
    await page.goto('/login');
    // Should automatically redirect back to dashboard
    await expect(page).toHaveURL(/\/dashboard\/venue/);
  });

  test('5. Logged-in user can click Log Out button on sidebar to safely sign out', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[type="email"], input[name="email"]').fill('sarah@greenvalley.co.uk');
    await page.locator('input[type="password"], input[name="password"]').fill('Password@123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/dashboard\/venue/, { timeout: 10000 });

    // Click Log Out button in sidebar
    const logoutBtn = page.getByRole('button', { name: /Log Out/i });
    await expect(logoutBtn).toBeVisible();
    await logoutBtn.click();

    // Verify redirected back to /login
    await expect(page).toHaveURL(/\/login/, { timeout: 8000 });

    // Verify dashboard is no longer accessible without logging in
    await page.goto('/dashboard/venue');
    await expect(page).toHaveURL(/\/login/);
  });
});
