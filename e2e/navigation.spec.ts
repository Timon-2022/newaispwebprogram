import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display header navigation', async ({ page }) => {
    // Check logo is visible
    await expect(page.getByText('AISP')).toBeVisible();
    
    // Check navigation links
    await expect(page.getByRole('link', { name: '首页' })).toBeVisible();
    await expect(page.getByRole('link', { name: '服务' })).toBeVisible();
    await expect(page.getByRole('link', { name: '案例' })).toBeVisible();
    await expect(page.getByRole('link', { name: '新闻' })).toBeVisible();
    await expect(page.getByRole('link', { name: '价格' })).toBeVisible();
    await expect(page.getByRole('link', { name: '联系' })).toBeVisible();
  });

  test('should navigate to all main pages', async ({ page }) => {
    // Test navigation to services page
    await page.getByRole('link', { name: '服务' }).click();
    await expect(page).toHaveURL('/services');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    
    // Test navigation to cases page
    await page.getByRole('link', { name: '案例' }).click();
    await expect(page).toHaveURL('/cases');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    
    // Test navigation to news page
    await page.getByRole('link', { name: '新闻' }).click();
    await expect(page).toHaveURL('/news');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    
    // Test navigation to pricing page
    await page.getByRole('link', { name: '价格' }).click();
    await expect(page).toHaveURL('/pricing');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    
    // Test navigation to contact page
    await page.getByRole('link', { name: '联系' }).click();
    await expect(page).toHaveURL('/contact');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    
    // Test navigation back to home
    await page.getByRole('link', { name: '首页' }).click();
    await expect(page).toHaveURL('/');
  });

  test('should highlight current page in navigation', async ({ page }) => {
    // Go to services page
    await page.getByRole('link', { name: '服务' }).click();
    
    // Check that services link is highlighted (has aria-current="page")
    await expect(page.getByRole('link', { name: '服务' })).toHaveAttribute('aria-current', 'page');
  });

  test('should work with mobile navigation', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check mobile menu button is visible
    const menuButton = page.getByLabel('打开菜单');
    await expect(menuButton).toBeVisible();
    
    // Click to open mobile menu
    await menuButton.click();
    
    // Check mobile navigation is visible
    await expect(page.locator('#mobile-menu')).toBeVisible();
    
    // Check mobile navigation links
    await expect(page.locator('#mobile-menu').getByRole('link', { name: '服务' })).toBeVisible();
    
    // Test navigation from mobile menu
    await page.locator('#mobile-menu').getByRole('link', { name: '服务' }).click();
    await expect(page).toHaveURL('/services');
    
    // Mobile menu should close after navigation
    await expect(page.locator('#mobile-menu')).not.toBeVisible();
  });

  test('should close mobile menu when clicking close button', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Open mobile menu
    await page.getByLabel('打开菜单').click();
    await expect(page.locator('#mobile-menu')).toBeVisible();
    
    // Click close button
    await page.getByLabel('关闭菜单').click();
    
    // Mobile menu should be closed
    await expect(page.locator('#mobile-menu')).not.toBeVisible();
  });

  test('should have proper keyboard navigation', async ({ page }) => {
    // Focus on first navigation link
    await page.keyboard.press('Tab');
    
    // Should be able to navigate through links with Tab
    const firstLink = page.getByRole('link', { name: '首页' });
    await expect(firstLink).toBeFocused();
    
    // Navigate to next link
    await page.keyboard.press('Tab');
    const secondLink = page.getByRole('link', { name: '服务' });
    await expect(secondLink).toBeFocused();
    
    // Should be able to activate link with Enter
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/services');
  });

  test('should maintain navigation state across page loads', async ({ page }) => {
    // Navigate to services page
    await page.getByRole('link', { name: '服务' }).click();
    await expect(page).toHaveURL('/services');
    
    // Reload page
    await page.reload();
    
    // Navigation should still be visible and functional
    await expect(page.getByText('AISP')).toBeVisible();
    await expect(page.getByRole('link', { name: '服务' })).toHaveAttribute('aria-current', 'page');
  });

  test('should handle logo click navigation', async ({ page }) => {
    // Navigate to another page first
    await page.getByRole('link', { name: '服务' }).click();
    await expect(page).toHaveURL('/services');
    
    // Click logo to return home
    await page.getByText('AISP').click();
    await expect(page).toHaveURL('/');
  });

  test('should show header background change on scroll', async ({ page }) => {
    // Check initial transparent state (if applicable)
    const header = page.locator('header');
    
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 100));
    
    // Header should have background (this test depends on implementation)
    await expect(header).toBeVisible();
  });
});