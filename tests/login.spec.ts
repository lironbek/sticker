import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display organization code input on first step', async ({ page }) => {
    // Check that org code input is visible
    await expect(page.getByTestId('org-number-input')).toBeVisible();
    await expect(page.getByTestId('org-submit-button')).toBeVisible();

    // Welcome text should be visible
    await expect(page.getByText('ברוכים הבאים')).toBeVisible();
    await expect(page.getByText('נא הקלד קוד ארגון כדי להמשיך')).toBeVisible();
  });

  test('should show error when submitting empty org code', async ({ page }) => {
    await page.getByTestId('org-submit-button').click();
    await expect(page.getByText('נא להזין קוד ארגון')).toBeVisible();
  });

  test('should proceed to credentials step after entering org code', async ({ page }) => {
    await page.getByTestId('org-number-input').fill('12345');
    await page.getByTestId('org-submit-button').click();

    // Should see username and password fields
    await expect(page.getByTestId('username-input')).toBeVisible();
    await expect(page.getByTestId('password-input')).toBeVisible();
    await expect(page.getByTestId('login-button')).toBeVisible();
  });

  test('should show error when submitting empty credentials', async ({ page }) => {
    // First enter org code
    await page.getByTestId('org-number-input').fill('12345');
    await page.getByTestId('org-submit-button').click();

    // Try to login without credentials
    await page.getByTestId('login-button').click();
    await expect(page.getByText('נא למלא את כל השדות')).toBeVisible();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    // Step 1: Enter org code
    await page.getByTestId('org-number-input').fill('12345');
    await page.getByTestId('org-submit-button').click();

    // Step 2: Enter credentials
    await page.getByTestId('username-input').fill('testuser');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    // Wait for navigation to editor
    await expect(page.getByText('Comax SmartLabel Editor')).toBeVisible({ timeout: 5000 });
  });

  test('should go back to org code step when clicking back button', async ({ page }) => {
    // Enter org code and proceed
    await page.getByTestId('org-number-input').fill('12345');
    await page.getByTestId('org-submit-button').click();

    // Click back button
    await page.getByRole('button', { name: 'חזור' }).click();

    // Should see org code input again
    await expect(page.getByTestId('org-number-input')).toBeVisible();
  });

  test('should submit org code with Enter key', async ({ page }) => {
    await page.getByTestId('org-number-input').fill('12345');
    await page.getByTestId('org-number-input').press('Enter');

    // Should proceed to credentials
    await expect(page.getByTestId('username-input')).toBeVisible();
  });

  test('should have correct Figma design colors', async ({ page }) => {
    // Check background color
    const mainDiv = page.locator('div').first();
    await expect(mainDiv).toHaveCSS('background', /rgb\(250, 251, 252\)/);

    // Check button color
    const submitButton = page.getByTestId('org-submit-button');
    await expect(submitButton).toHaveCSS('background-color', 'rgb(96, 165, 17)');
  });
});
