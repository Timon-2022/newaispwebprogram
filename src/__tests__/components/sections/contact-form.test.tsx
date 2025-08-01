import { render, screen, fireEvent, waitFor } from '@/__tests__/utils/test-utils'
import userEvent from '@testing-library/user-event'
import { ContactForm } from '@/components/sections/contact-form'

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}))

describe('ContactForm Component', () => {
  it('renders form with all required fields', () => {
    render(<ContactForm />)
    
    expect(screen.getByLabelText(/姓名/)).toBeInTheDocument()
    expect(screen.getByLabelText(/邮箱/)).toBeInTheDocument()
    expect(screen.getByLabelText(/公司名称/)).toBeInTheDocument()
    expect(screen.getByLabelText(/详细需求/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /发送消息/ })).toBeInTheDocument()
  })

  it('renders custom title and description', () => {
    const customTitle = '自定义标题'
    const customDescription = '自定义描述'
    
    render(
      <ContactForm 
        title={customTitle} 
        description={customDescription} 
      />
    )
    
    expect(screen.getByText(customTitle)).toBeInTheDocument()
    expect(screen.getByText(customDescription)).toBeInTheDocument()
  })

  it('pre-selects service when selectedPlan is provided', () => {
    render(<ContactForm selectedPlan="premium" />)
    
    const premiumCheckbox = screen.getByLabelText(/完整报告/)
    expect(premiumCheckbox).toBeChecked()
  })

  it('validates required fields on submit', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    
    const submitButton = screen.getByRole('button', { name: /发送消息/ })
    await user.click(submitButton)
    
    expect(screen.getByText('请输入您的姓名')).toBeInTheDocument()
    expect(screen.getByText('请输入邮箱地址')).toBeInTheDocument()
    expect(screen.getByText('请描述您的需求')).toBeInTheDocument()
  })

  it('validates email format', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    
    // Fill name and message to avoid other validation errors
    await user.type(screen.getByLabelText(/姓名/), '张三')
    await user.type(screen.getByLabelText(/详细需求/), '测试需求')
    
    const emailInput = screen.getByLabelText(/邮箱/)
    await user.type(emailInput, 'invalid-email')
    
    const submitButton = screen.getByRole('button', { name: /发送消息/ })
    await user.click(submitButton)
    
    // Check for email validation error
    expect(screen.getByText('请输入有效的邮箱地址')).toBeInTheDocument()
  })

  it('clears validation errors when user types', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    
    // Trigger validation error
    const submitButton = screen.getByRole('button', { name: /发送消息/ })
    await user.click(submitButton)
    
    expect(screen.getByText('请输入您的姓名')).toBeInTheDocument()
    
    // Type in name field
    const nameInput = screen.getByLabelText(/姓名/)
    await user.type(nameInput, '张三')
    
    // Error should be cleared
    expect(screen.queryByText('请输入您的姓名')).not.toBeInTheDocument()
  })

  it('handles service interest selection', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    
    const basicCheckbox = screen.getByLabelText(/基础报告/)
    const premiumCheckbox = screen.getByLabelText(/完整报告/)
    
    // Select basic service
    await user.click(basicCheckbox)
    expect(basicCheckbox).toBeChecked()
    
    // Select premium service
    await user.click(premiumCheckbox)
    expect(premiumCheckbox).toBeChecked()
    
    // Deselect basic service
    await user.click(basicCheckbox)
    expect(basicCheckbox).not.toBeChecked()
    expect(premiumCheckbox).toBeChecked()
  })

  it('submits form with valid data', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    
    // Fill in required fields
    await user.type(screen.getByLabelText(/姓名/), '张三')
    await user.type(screen.getByLabelText(/邮箱/), 'zhangsan@example.com')
    await user.type(screen.getByLabelText(/详细需求/), '我需要SEO优化服务')
    
    // Submit form
    const submitButton = screen.getByRole('button', { name: /发送消息/ })
    await user.click(submitButton)
    
    // Should show loading state
    expect(screen.getByText(/发送中.../)).toBeInTheDocument()
    expect(submitButton).toBeDisabled()
  })

  it('shows success message after successful submission', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    
    // Fill in required fields
    await user.type(screen.getByLabelText(/姓名/), '张三')
    await user.type(screen.getByLabelText(/邮箱/), 'zhangsan@example.com')
    await user.type(screen.getByLabelText(/详细需求/), '我需要SEO优化服务')
    
    // Submit form
    const submitButton = screen.getByRole('button', { name: /发送消息/ })
    await user.click(submitButton)
    
    // Wait for success message
    await waitFor(() => {
      expect(screen.getByText('消息发送成功！')).toBeInTheDocument()
    }, { timeout: 3000 })
    
    expect(screen.getByText(/感谢您的咨询/)).toBeInTheDocument()
  })

  it('allows returning to form from success state', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    
    // Fill and submit form
    await user.type(screen.getByLabelText(/姓名/), '张三')
    await user.type(screen.getByLabelText(/邮箱/), 'zhangsan@example.com')
    await user.type(screen.getByLabelText(/详细需求/), '我需要SEO优化服务')
    
    const submitButton = screen.getByRole('button', { name: /发送消息/ })
    await user.click(submitButton)
    
    // Wait for success message
    await waitFor(() => {
      expect(screen.getByText('消息发送成功！')).toBeInTheDocument()
    }, { timeout: 3000 })
    
    // Click "发送新消息" button
    const newMessageButton = screen.getByRole('button', { name: /发送新消息/ })
    await user.click(newMessageButton)
    
    // Should return to form
    expect(screen.getByLabelText(/姓名/)).toBeInTheDocument()
  })

  it('renders all service options', () => {
    render(<ContactForm />)
    
    expect(screen.getByLabelText(/基础报告/)).toBeInTheDocument()
    expect(screen.getByLabelText(/完整报告/)).toBeInTheDocument()
    expect(screen.getByLabelText(/月度服务/)).toBeInTheDocument()
    expect(screen.getByLabelText(/企业定制/)).toBeInTheDocument()
    expect(screen.getByLabelText(/免费咨询/)).toBeInTheDocument()
    expect(screen.getByLabelText(/其他需求/)).toBeInTheDocument()
  })

  it('has proper accessibility attributes', () => {
    render(<ContactForm />)
    
    // Check form labels are properly associated
    const nameInput = screen.getByLabelText(/姓名/)
    expect(nameInput).toHaveAttribute('id', 'name')
    
    const emailInput = screen.getByLabelText(/邮箱/)
    expect(emailInput).toHaveAttribute('type', 'email')
    expect(emailInput).toHaveAttribute('id', 'email')
    
    const messageInput = screen.getByLabelText(/详细需求/)
    expect(messageInput).toHaveAttribute('id', 'message')
    
    // Check required field indicators
    expect(screen.getAllByText('*')).toHaveLength(3) // name, email, message
  })

  it('includes privacy policy and terms links', () => {
    render(<ContactForm />)
    
    expect(screen.getByText(/隐私政策/)).toBeInTheDocument()
    expect(screen.getByText(/服务条款/)).toBeInTheDocument()
  })
})