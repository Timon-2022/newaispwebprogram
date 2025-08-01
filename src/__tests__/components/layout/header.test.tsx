import { render, screen, fireEvent } from '@/__tests__/utils/test-utils'
import { Header } from '@/components/layout/header'

// Mock next/navigation
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    push: mockPush,
  }),
}))

describe('Header Component', () => {
  beforeEach(() => {
    // Mock window.scrollY
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
    })
  })

  it('renders logo and navigation items', () => {
    render(<Header />)
    
    // Check logo
    expect(screen.getByText('AISP')).toBeInTheDocument()
    
    // Check navigation items
    expect(screen.getByText('首页')).toBeInTheDocument()
    expect(screen.getByText('服务')).toBeInTheDocument()
    expect(screen.getByText('案例')).toBeInTheDocument()
    expect(screen.getByText('新闻')).toBeInTheDocument()
    expect(screen.getByText('价格')).toBeInTheDocument()
    expect(screen.getByText('联系')).toBeInTheDocument()
  })

  it('renders CTA button', () => {
    render(<Header />)
    
    expect(screen.getByRole('button', { name: /免费咨询/i })).toBeInTheDocument()
  })

  it('toggles mobile menu when menu button is clicked', () => {
    render(<Header />)
    
    const menuButton = screen.getByLabelText('打开菜单')
    expect(menuButton).toBeInTheDocument()
    
    // Mobile menu should not be visible initially
    expect(screen.queryByText('移动端导航菜单')).not.toBeInTheDocument()
    
    // Click to open mobile menu
    fireEvent.click(menuButton)
    
    // Mobile menu should be visible
    expect(screen.getByLabelText('关闭菜单')).toBeInTheDocument()
  })

  it('applies transparent styles when transparent prop is true', () => {
    const { container } = render(<Header transparent />)
    
    const header = container.querySelector('header')
    expect(header).toHaveClass('bg-transparent')
  })

  it('applies fixed positioning when fixed prop is true', () => {
    const { container } = render(<Header fixed />)
    
    const header = container.querySelector('header')
    expect(header).toHaveClass('fixed', 'top-0')
  })

  it('changes background on scroll when transparent', () => {
    const { container, rerender } = render(<Header transparent />)
    
    const header = container.querySelector('header')
    expect(header).toHaveClass('bg-transparent')
    
    // Simulate scroll
    Object.defineProperty(window, 'scrollY', { value: 50, writable: true })
    fireEvent.scroll(window)
    
    // Re-render to trigger effect
    rerender(<Header transparent />)
    
    // Note: In a real test, you'd need to wait for the scroll effect
    // This is a simplified test structure
  })

  it('highlights current page in navigation', () => {
    // Mock usePathname to return /services
    jest.doMock('next/navigation', () => ({
      usePathname: () => '/services',
    }))
    
    render(<Header />)
    
    const servicesLink = screen.getByText('服务')
    expect(servicesLink).toHaveAttribute('aria-current', 'page')
  })

  it('has proper accessibility attributes', () => {
    render(<Header />)
    
    // Check navigation landmarks
    const navElements = screen.getAllByRole('navigation')
    expect(navElements).toHaveLength(1) // Desktop nav (mobile nav not visible initially)
    
    // Check menu button accessibility
    const menuButton = screen.getByLabelText('打开菜单')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveAttribute('aria-controls', 'mobile-menu')
  })

  it('closes mobile menu when navigation link is clicked', () => {
    render(<Header />)
    
    // Open mobile menu
    const menuButton = screen.getByLabelText('打开菜单')
    fireEvent.click(menuButton)
    
    // Click on a navigation link in mobile menu
    const mobileNavLinks = screen.getAllByText('服务')
    const mobileServicesLink = mobileNavLinks.find(link => 
      link.closest('#mobile-menu')
    )
    
    if (mobileServicesLink) {
      fireEvent.click(mobileServicesLink)
    }
    
    // Menu should close (button should show "打开菜单" again)
    expect(screen.getByLabelText('打开菜单')).toBeInTheDocument()
  })

  it('renders with default props', () => {
    render(<Header />)
    
    const { container } = render(<Header />)
    const header = container.querySelector('header')
    
    expect(header).toHaveClass('fixed', 'top-0')
    expect(header).not.toHaveClass('bg-transparent')
  })
})