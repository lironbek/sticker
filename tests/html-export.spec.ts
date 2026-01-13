import { test, expect } from '@playwright/test';

test.describe('HTML Export Feature', () => {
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

  test('should open HTML code modal', async ({ page }) => {
    // Click the code icon button in header
    await page.locator('button[title="צפה בקוד HTML"]').click();

    // Check modal is open
    await expect(page.getByText('ייצוא קוד HTML')).toBeVisible();
  });

  test('should display valid HTML code in modal', async ({ page }) => {
    await page.locator('button[title="צפה בקוד HTML"]').click();

    // Check that HTML structure is present
    await expect(page.getByText(/<!DOCTYPE html>/)).toBeVisible();
    await expect(page.getByText(/<html lang="he"/)).toBeVisible();
  });

  test('should have copy and download buttons', async ({ page }) => {
    await page.locator('button[title="צפה בקוד HTML"]').click();

    await expect(page.getByRole('button', { name: /העתק קוד/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /הורד קובץ/ })).toBeVisible();
  });

  test('should close modal when clicking close button', async ({ page }) => {
    await page.locator('button[title="צפה בקוד HTML"]').click();
    await expect(page.getByText('ייצוא קוד HTML')).toBeVisible();

    // Click close button
    await page.getByRole('button', { name: /סגור/ }).click();

    // Modal should be closed
    await expect(page.getByText('ייצוא קוד HTML')).not.toBeVisible();
  });

  test('should download HTML file when clicking download', async ({ page }) => {
    await page.locator('button[title="צפה בקוד HTML"]').click();

    // Set up download listener
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: /הורד קובץ/ }).click();
    const download = await downloadPromise;

    // Verify download
    expect(download.suggestedFilename()).toBe('comax-label.html');
  });
});
