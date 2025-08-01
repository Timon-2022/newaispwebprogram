import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('should display contact form with all fields', async ({ page }) => {
    // Check form title
    await expect(page.getByRole('heading', { name: /发送消息/ })).toBeVisible();
    
    // Check required fields
    await expect(page.getByLabel(/姓名.*\*/)).toBeVisible();
    await expect(page.getByLabel(/邮箱.*\*/)).toBeVisible();
    await expect(page.getByLabel(/详细需求.*\*/)).toBeVisible();
    
    // Check optional fields
    await expect(page.getByLabel(/公司名称/)).toBeVisible();
    await expect(page.getByLabel(/联系电话/)).toBeVisible();
    
    // Check service interest checkboxes
    await expect(page.getByLabel(/基础报告/)).toBeVisible();
    await expect(page.getByLabel(/完整报告/)).toBeVisible();
    await expect(page.getByLabel(/月度服务/)).toBeVisible();
    await expect(page.getByLabel(/企业定制/)).toBeVisible();
    
    // Check submit button
    await expect(page.getByRole('button', { name: /发送消息/ })).toBeVisible();
  });

  test('should show validation errors for empty required fields', async ({ page }) => {
    // Click submit without filling required fields
    await page.getByRole('button', { name: /发送消息/ }).click();
    
    // Check validation error messages
    await expect(page.getByText('请输入您的姓名')).toBeVisible();
    await expect(page.getByText('请输入邮箱地址')).toBeVisible();
    await expect(page.getByText('请描述您的需求')).toBeVisible();
  });

  test('should validate email format', async ({ page }) => {
    // Fill name and message but invalid email
    await page.getByLabel(/姓名/).fill('张三');
    await page.getByLabel(/邮箱/).fill('invalid-email');
    await page.getByLabel(/详细需求/).fill('测试需求');
    
    // Submit form
    await page.getByRole('button', { name: /发送消息/ }).click();
    
    // Check email validation error
    await expect(page.getByText('请输入有效的邮箱地址')).toBeVisible();
  });

  test('should clear validation errors when user types', async ({ page }) => {
    // Trigger validation errors
    await page.getByRole('button', { name: /发送消息/ }).click();
    await expect(page.getByText('请输入您的姓名')).toBeVisible();
    
    // Type in name field
    await page.getByLabel(/姓名/).fill('张三');
    
    // Error should be cleared
    await expect(page.getByText('请输入您的姓名')).not.toBeVisible();
  });

  test('should handle service interest selection', async ({ page }) => {
    // Select basic service
    const basicCheckbox = page.getByLabel(/基础报告/);
    await basicCheckbox.check();
    await expect(basicCheckbox).toBeChecked();
    
    // Select premium service
    const premiumCheckbox = page.getByLabel(/完整报告/);
    await premiumCheckbox.check();
    await expect(premiumCheckbox).toBeChecked();
    
    // Deselect basic service
    await basicCheckbox.uncheck();
    await expect(basicCheckbox).not.toBeChecked();
    await expect(premiumCheckbox).toBeChecked();
  });

  test('should submit form with valid data', async ({ page }) => {
    // Fill all required fields
    await page.getByLabel(/姓名/).fill('张三');
    await page.getByLabel(/邮箱/).fill('zhangsan@example.com');
    await page.getByLabel(/公司名称/).fill('测试公司');
    await page.getByLabel(/联系电话/).fill('13800138000');
    await page.getByLabel(/详细需求/).fill('我需要SEO优化服务，希望提升网站排名');
    
    // Select a service
    await page.getByLabel(/完整报告/).check();
    
    // Submit form
    await page.getByRole('button', { name: /发送消息/ }).click();
    
    // Should show loading state
    await expect(page.getByText(/发送中.../)).toBeVisible();
    
    // Should show success message (wait for it)
    await expect(page.getByText('消息发送成功！')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText(/感谢您的咨询/)).toBeVisible();
  });

  test('should allow returning to form from success state', async ({ page }) => {
    // Submit form successfully first
    await page.getByLabel(/姓名/).fill('张三');
    await page.getByLabel(/邮箱/).fill('zhangsan@example.com');
    await page.getByLabel(/详细需求/).fill('测试需求');
    await page.getByRole('button', { name: /发送消息/ }).click();
    
    // Wait for success message
    await expect(page.getByText('消息发送成功！')).toBeVisible({ timeout: 10000 });
    
    // Click "发送新消息" button
    await page.getByRole('button', { name: /发送新消息/ }).click();
    
    // Should return to form
    await expect(page.getByLabel(/姓名/)).toBeVisible();
    await expect(page.getByLabel(/邮箱/)).toBeVisible();
    
    // Form should be reset
    await expect(page.getByLabel(/姓名/)).toHaveValue('');
    await expect(page.getByLabel(/邮箱/)).toHaveValue('');
  });

  test('should be accessible with keyboard navigation', async ({ page }) => {
    // Tab through form fields
    await page.keyboard.press('Tab');
    await expect(page.getByLabel(/姓名/)).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(page.getByLabel(/公司名称/)).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(page.getByLabel(/邮箱/)).toBeFocused();
    
    // Should be able to fill fields with keyboard
    await page.keyboard.type('test@example.com');
    await expect(page.getByLabel(/邮箱/)).toHaveValue('test@example.com');
  });

  test('should handle form submission with keyboard', async ({ page }) => {
    // Fill required fields
    await page.getByLabel(/姓名/).fill('张三');
    await page.getByLabel(/邮箱/).fill('zhangsan@example.com');
    await page.getByLabel(/详细需求/).fill('测试需求');
    
    // Focus on submit button and press Enter
    await page.getByRole('button', { name: /发送消息/ }).focus();
    await page.keyboard.press('Enter');
    
    // Should show loading state
    await expect(page.getByText(/发送中.../)).toBeVisible();
  });

  test('should work on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Form should be visible and usable
    await expect(page.getByLabel(/姓名/)).toBeVisible();
    await expect(page.getByLabel(/邮箱/)).toBeVisible();
    
    // Should be able to fill and submit form
    await page.getByLabel(/姓名/).fill('张三');
    await page.getByLabel(/邮箱/).fill('zhangsan@example.com');
    await page.getByLabel(/详细需求/).fill('移动端测试');
    
    await page.getByRole('button', { name: /发送消息/ }).click();
    await expect(page.getByText(/发送中.../)).toBeVisible();
  });

  test('should display privacy policy and terms links', async ({ page }) => {
    // Check privacy policy and terms links are present
    await expect(page.getByRole('link', { name: /隐私政策/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /服务条款/ })).toBeVisible();
  });

  test('should pre-select service when coming from pricing page', async ({ page }) => {
    // Navigate to pricing page first, then to contact with selected plan
    await page.goto('/pricing');
    
    // Click on a pricing plan's contact button (assuming it exists)
    // This would depend on the actual implementation
    // For now, we'll test the direct URL approach
    await page.goto('/contact?plan=premium');
    
    // Premium service should be pre-selected
    const premiumCheckbox = page.getByLabel(/完整报告/);
    await expect(premiumCheckbox).toBeChecked();
  });
});