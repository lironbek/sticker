import { test, expect } from '@playwright/test';

test.describe('Print History Page with Carousel', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/');
    await page.getByTestId('org-number-input').fill('12345');
    await page.getByTestId('username-input').fill('testuser');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();

    // Wait for editor to load
    await expect(page.getByText('Comax SmartLabel Editor')).toBeVisible({ timeout: 5000 });

    // Open profile menu and navigate to history
    await page.locator('button:has(svg.lucide-user-circle)').click();
    await page.getByTestId('history-button').click();

    // Wait for history page to load
    await expect(page.getByText('היסטוריית הדפסות')).toBeVisible({ timeout: 5000 });
  });

  test('should display carousel with stickers', async ({ page }) => {
    // Check that carousel elements are visible
    await expect(page.getByTestId('carousel-center-item')).toBeVisible();
    await expect(page.getByTestId('carousel-prev')).toBeVisible();
    await expect(page.getByTestId('carousel-next')).toBeVisible();
  });

  test('should navigate carousel with next/prev buttons', async ({ page }) => {
    // Get initial sticker info
    const initialOrderText = await page.locator('[data-testid="carousel-center-item"]').textContent();

    // Click next
    await page.getByTestId('carousel-next').click();
    await page.waitForTimeout(500); // Wait for animation

    // Verify content changed
    const afterNextText = await page.locator('[data-testid="carousel-center-item"]').textContent();
    expect(afterNextText).not.toBe(initialOrderText);

    // Click previous
    await page.getByTestId('carousel-prev').click();
    await page.waitForTimeout(500);

    // Verify we're back
    const afterPrevText = await page.locator('[data-testid="carousel-center-item"]').textContent();
    expect(afterPrevText).toBe(initialOrderText);
  });

  test('should show blurred side items', async ({ page }) => {
    // Check that side items exist with blur
    const sideItems = page.locator('[data-testid="carousel-side-item"]');
    await expect(sideItems.first()).toBeVisible();
  });

  test('should display sticker details for selected item', async ({ page }) => {
    // Check that sticker details section is visible
    await expect(page.getByText('פרטי הדפסה')).toBeVisible();
    await expect(page.getByText('מספר הזמנה:')).toBeVisible();
    await expect(page.getByText('לקוח:')).toBeVisible();
    await expect(page.getByText('תאריך הדפסה:')).toBeVisible();
  });

  test('should navigate back to editor', async ({ page }) => {
    await page.getByTestId('back-button').click();

    // Should be back at editor
    await expect(page.getByText('Comax SmartLabel Editor')).toBeVisible({ timeout: 5000 });
  });

  test('should show 20 stickers total', async ({ page }) => {
    // Check pagination indicator shows total
    await expect(page.getByText(/1 \/ 20/)).toBeVisible();
  });
});
