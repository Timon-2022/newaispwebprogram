import { render, screen } from '@/__tests__/utils/test-utils'
import NotFound from '@/app/not-found'

// Mock window.history.back
const mockBack = jest.fn()
Object.defineProperty(window, 'history', {
  value: { back: mockBack },
  writable: true
})

describe('NotFound Page', () => {
  beforeEach(() => {
    mockBack.mockClear()
  })

  it('renders 404 error message', () => {
    render(<NotFound />)
    
    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('页面未找到')).toBeInTheDocument()
    expect(screen.getByText(/抱歉，您访问的页面不存在或已被移动/)).toBeInTheDocument()
  })

  it('renders search suggestions', () => {
    render(<NotFound />)
    
    expect(screen.getByText('搜索建议')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('搜索您需要的内容...')).toBeInTheDocument()
    
    // Check for some search suggestion tags
    expect(screen.getByText('AI搜索优化')).toBeInTheDocument()
    expect(screen.getByText('SEO服务')).toBeInTheDocument()
  })

  it('renders popular pages navigation', () => {
    render(<NotFound />)
    
    expect(screen.getByText('您可能在寻找这些页面')).toBeInTheDocument()
    
    // Check for navigation links
    expect(screen.getByText('首页')).toBeInTheDocument()
    expect(screen.getByText('服务')).toBeInTheDocument()
    expect(screen.getByText('案例')).toBeInTheDocument()
    expect(screen.getByText('新闻')).toBeInTheDocument()
    expect(screen.getByText('价格')).toBeInTheDocument()
    expect(screen.getByText('联系')).toBeInTheDocument()
  })

  it('renders action buttons', () => {
    render(<NotFound />)
    
    expect(screen.getByText('返回上一页')).toBeInTheDocument()
    expect(screen.getByText('返回首页')).toBeInTheDocument()
    expect(screen.getByText('联系支持')).toBeInTheDocument()
  })

  it('renders help information', () => {
    render(<NotFound />)
    
    expect(screen.getByText('需要帮助？')).toBeInTheDocument()
    expect(screen.getByText('400-123-4567')).toBeInTheDocument()
    expect(screen.getByText('support@aisp.com')).toBeInTheDocument()
  })

  it('has correct links for popular pages', () => {
    render(<NotFound />)
    
    const homeLink = screen.getByRole('link', { name: /返回首页/ })
    expect(homeLink).toHaveAttribute('href', '/')
    
    const contactLink = screen.getByRole('link', { name: /联系支持/ })
    expect(contactLink).toHaveAttribute('href', '/contact')
  })
})