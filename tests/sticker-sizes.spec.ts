import { test, expect } from '@playwright/test';

test.describe('Sticker Sizes', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/');
    await page.getByTestId('org-number-input').fill('12345');
    await page.getByTestId('username-input').fill('testuser');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    // Wait for editor to load
    await expect(page.getByText('Comax SmartLabel Editor')).toBeVisible({ timeout: 5000 });
  });

  test('should display only 10x10 and 10x15 size options', async ({ page }) => {
    // Check that only the two allowed sizes are visible
    await expect(page.getByRole('button', { name: /10 × 10 ס״מ/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /10 × 15 ס״מ/ })).toBeVisible();

    // Verify that other sizes are NOT visible
    await expect(page.getByRole('button', { name: /5 × 10/ })).not.toBeVisible();
    await expect(page.getByRole('button', { name: /15 × 15/ })).not.toBeVisible();
    await expect(page.getByRole('button', { name: /20 × 15/ })).not.toBeVisible();
    await expect(page.getByRole('button', { name: /מותאם אישית/ })).not.toBeVisible();
  });

  test('should switch between 10x10 and 10x15 sizes', async ({ page }) => {
    // Click 10x15 size
    await page.getByRole('button', { name: /10 × 15 ס״מ/ }).click();

    // Verify the button is selected (has green background)
    const button1015 = page.getByRole('button', { name: /10 × 15 ס״מ/ });
    await expect(button1015).toHaveClass(/bg-green-600/);

    // Click 10x10 size
    await page.getByRole('button', { name: /10 × 10 ס״מ/ }).click();

    // Verify 10x10 is now selected
    const button1010 = page.getByRole('button', { name: /10 × 10 ס״מ/ });
    await expect(button1010).toHaveClass(/bg-green-600/);
  });

  test('should show sticker size label in cm', async ({ page }) => {
    // Check that the section title mentions cm
    await expect(page.getByText('גודל מדבקה (ס״מ)')).toBeVisible();
  });
});
