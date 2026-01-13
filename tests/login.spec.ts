import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display login form with all required fields', async ({ page }) => {
    // Check that all login fields are visible
    await expect(page.getByTestId('org-number-input')).toBeVisible();
    await expect(page.getByTestId('username-input')).toBeVisible();
    await expect(page.getByTestId('password-input')).toBeVisible();
    await expect(page.getByTestId('login-button')).toBeVisible();
  });

  test('should show error when submitting empty form', async ({ page }) => {
    await page.getByTestId('login-button').click();
    await expect(page.getByText('נא למלא את כל השדות')).toBeVisible();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await page.getByTestId('org-number-input').fill('12345');
    await page.getByTestId('username-input').fill('testuser');
    await page.getByTestId('password-input').fill('password123');

    await page.getByTestId('login-button').click();

    // Wait for navigation to editor
    await expect(page.getByText('Comax SmartLabel Editor')).toBeVisible({ timeout: 5000 });
  });

  test('should toggle password visibility', async ({ page }) => {
    const passwordInput = page.getByTestId('password-input');

    // Initially password should be hidden
    await expect(passwordInput).toHaveAttribute('type', 'password');

    // Click eye icon to show password
    await page.locator('button:has(svg.lucide-eye)').click();
    await expect(passwordInput).toHaveAttribute('type', 'text');

    // Click again to hide
    await page.locator('button:has(svg.lucide-eye-off)').click();
    await expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
