import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load and display hero section', async ({ page }) => {
    // Check hero section is visible
    await expect(page.locator('section').first()).toBeVisible();
    
    // Check hero title
    await expect(page.getByRole('heading', { level: 1 })).toContainText('AI搜索');
    
    // Check CTA buttons
    await expect(page.getByRole('button', { name: /免费咨询/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /了解更多/ })).toBeVisible();
  });

  test('should navigate to contact page when clicking CTA button', async ({ page }) => {
    // Click the "免费咨询" button
    await page.getByRole('button', { name: /免费咨询/ }).first().click();
    
    // Should navigate to contact page
    await expect(page).toHaveURL('/contact');
  });

  test('should display services section', async ({ page }) => {
    // Check services section heading
    await expect(page.getByRole('heading', { name: '我们的核心服务' })).toBeVisible();
    
    // Check service cards are present
    const serviceCards = page.locator('[data-testid="service-card"]');
    await expect(serviceCards).toHaveCount(4); // Assuming 4 services
  });

  test('should display cases section', async ({ page }) => {
    // Check cases section heading
    await expect(page.getByRole('heading', { name: '成功案例' })).toBeVisible();
    
    // Check case cards are present
    const caseCards = page.locator('[data-testid="case-card"]');
    await expect(caseCards).toHaveCount(2); // Featured cases
  });

  test('should display news section', async ({ page }) => {
    // Check news section heading
    await expect(page.getByRole('heading', { name: '最新资讯' })).toBeVisible();
    
    // Check article cards are present
    const articleCards = page.locator('[data-testid="article-card"]');
    await expect(articleCards).toHaveCount(3); // Featured articles
  });

  test('should navigate to services page', async ({ page }) => {
    // Click "查看所有服务" button
    await page.getByRole('link', { name: /查看所有服务/ }).click();
    
    // Should navigate to services page
    await expect(page).toHaveURL('/services');
  });

  test('should navigate to cases page', async ({ page }) => {
    // Click "查看所有案例" button
    await page.getByRole('link', { name: /查看所有案例/ }).click();
    
    // Should navigate to cases page
    await expect(page).toHaveURL('/cases');
  });

  test('should navigate to news page', async ({ page }) => {
    // Click "查看所有文章" button
    await page.getByRole('link', { name: /查看所有文章/ }).click();
    
    // Should navigate to news page
    await expect(page).toHaveURL('/news');
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check hero section is still visible
    await expect(page.locator('section').first()).toBeVisible();
    
    // Check mobile menu button is visible
    await expect(page.getByLabel('打开菜单')).toBeVisible();
  });

  test('should have proper accessibility', async ({ page }) => {
    // Check for main heading
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    
    // Check for proper heading hierarchy
    const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();
    expect(headings.length).toBeGreaterThan(0);
    
    // Check for alt text on images
    const images = await page.locator('img').all();
    for (const image of images) {
      await expect(image).toHaveAttribute('alt');
    }
  });

  test('should load without console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Filter out known acceptable errors (like 404s for optional resources)
    const criticalErrors = consoleErrors.filter(error => 
      !error.includes('404') && 
      !error.includes('favicon') &&
      !error.includes('manifest')
    );
    
    expect(criticalErrors).toHaveLength(0);
  });

  test('should have fast loading performance', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    
    // Should load within 5 seconds
    expect(loadTime).toBeLessThan(5000);
  });
});