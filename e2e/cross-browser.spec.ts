import { test, expect, devices } from '@playwright/test';

// Test across different browsers and devices
const testCases = [
  { name: 'Desktop Chrome', device: devices['Desktop Chrome'] },
  { name: 'Desktop Firefox', device: devices['Desktop Firefox'] },
  { name: 'Desktop Safari', device: devices['Desktop Safari'] },
  { name: 'Mobile Chrome', device: devices['Pixel 5'] },
  { name: 'Mobile Safari', device: devices['iPhone 12'] },
];

testCases.forEach(({ name, device }) => {
  test.describe(`Cross-browser compatibility - ${name}`, () => {
    test.use({ ...device });

    test('should load homepage correctly', async ({ page }) => {
      await page.goto('/');
      
      // Check basic page structure
      await expect(page.locator('header')).toBeVisible();
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      
      // Check navigation
      await expect(page.getByRole('link', { name: '首页' })).toBeVisible();
      await expect(page.getByRole('link', { name: '服务' })).toBeVisible();
    });

    test('should handle navigation correctly', async ({ page }) => {
      await page.goto('/');
      
      // Navigate to services page
      await page.getByRole('link', { name: '服务' }).click();
      await expect(page).toHaveURL('/services');
      
      // Check services page loads
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });

    test('should display responsive design correctly', async ({ page }) => {
      await page.goto('/');
      
      // Check if mobile menu is visible on small screens
      const isMobile = device.viewport?.width && device.viewport.width < 768;
      
      if (isMobile) {
        await expect(page.getByLabel('打开菜单')).toBeVisible();
      } else {
        // Desktop navigation should be visible
        await expect(page.getByRole('navigation')).toBeVisible();
      }
    });

    test('should handle form interactions', async ({ page }) => {
      await page.goto('/contact');
      
      // Fill out contact form
      await page.getByLabel(/姓名/).fill('测试用户');
      await page.getByLabel(/邮箱/).fill('test@example.com');
      await page.getByLabel(/详细需求/).fill('这是一个跨浏览器测试');
      
      // Check form validation
      const submitButton = page.getByRole('button', { name: /发送消息/ });
      await expect(submitButton).toBeVisible();
      await expect(submitButton).toBeEnabled();
    });

    test('should support keyboard navigation', async ({ page }) => {
      await page.goto('/');
      
      // Tab through navigation
      await page.keyboard.press('Tab');
      
      // Check if focus is visible (this might vary by browser)
      const focusedElement = await page.locator(':focus');
      await expect(focusedElement).toBeVisible();
    });

    test('should load CSS and JavaScript correctly', async ({ page }) => {
      await page.goto('/');
      
      // Check if styles are applied
      const header = page.locator('header');
      await expect(header).toHaveCSS('position', 'fixed');
      
      // Check if JavaScript interactions work
      const button = page.getByRole('button').first();
      if (await button.isVisible()) {
        await expect(button).toBeEnabled();
      }
    });

    test('should handle images correctly', async ({ page }) => {
      await page.goto('/');
      
      // Check if images load (if any)
      const images = page.locator('img');
      const imageCount = await images.count();
      
      if (imageCount > 0) {
        // Check first image loads
        const firstImage = images.first();
        await expect(firstImage).toBeVisible();
        
        // Check image has alt text
        await expect(firstImage).toHaveAttribute('alt');
      }
    });

    test('should maintain performance standards', async ({ page }) => {
      const startTime = Date.now();
      
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      const loadTime = Date.now() - startTime;
      
      // Should load within reasonable time (adjust based on device)
      const maxLoadTime = isMobile(device) ? 8000 : 5000;
      expect(loadTime).toBeLessThan(maxLoadTime);
    });
  });
});

function isMobile(device: any): boolean {
  return device.viewport?.width && device.viewport.width < 768;
}

// Additional browser-specific tests
test.describe('Browser-specific features', () => {
  test('should work with different viewport sizes', async ({ page }) => {
    // Test different viewport sizes
    const viewports = [
      { width: 320, height: 568 }, // iPhone SE
      { width: 768, height: 1024 }, // iPad
      { width: 1920, height: 1080 }, // Desktop
    ];

    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await page.goto('/');
      
      // Check layout adapts
      await expect(page.locator('header')).toBeVisible();
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  });

  test('should handle touch interactions on mobile', async ({ page, browserName }) => {
    // Only test touch on mobile-like browsers
    if (browserName === 'webkit') {
      await page.goto('/');
      
      // Test touch interactions if mobile menu exists
      const mobileMenuButton = page.getByLabel('打开菜单');
      if (await mobileMenuButton.isVisible()) {
        await mobileMenuButton.tap();
        await expect(page.locator('#mobile-menu')).toBeVisible();
      }
    }
  });

  test('should support browser back/forward navigation', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to another page
    await page.getByRole('link', { name: '服务' }).click();
    await expect(page).toHaveURL('/services');
    
    // Use browser back button
    await page.goBack();
    await expect(page).toHaveURL('/');
    
    // Use browser forward button
    await page.goForward();
    await expect(page).toHaveURL('/services');
  });
});