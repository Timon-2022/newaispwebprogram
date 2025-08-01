import { render, screen } from '@/__tests__/utils/test-utils'
import { HeroSection } from '@/components/sections/hero-section'

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    section: ({ children, ...props }: any) => <section {...props}>{children}</section>,
    h1: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  },
  AnimatePresence: ({ children }: any) => children,
}))

const mockProps = {
  title: '智能搜索 优化专家',
  subtitle: '基于AI技术的搜索引擎优化解决方案，帮助您的网站获得更好的排名和流量',
  ctaButtons: [
    { text: '免费分析', href: '/contact', variant: 'primary' as const },
    { text: '查看案例', href: '/cases', variant: 'outline' as const }
  ]
}

describe('HeroSection Component', () => {
  beforeEach(() => {
    // Mock canvas context
    HTMLCanvasElement.prototype.getContext = jest.fn(() => ({
      clearRect: jest.fn(),
      beginPath: jest.fn(),
      arc: jest.fn(),
      fill: jest.fn(),
      stroke: jest.fn(),
      moveTo: jest.fn(),
      lineTo: jest.fn(),
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
    }))
  })

  it('renders hero section with title and subtitle', () => {
    render(<HeroSection {...mockProps} />)
    
    expect(screen.getByText('智能搜索')).toBeInTheDocument()
    expect(screen.getByText('优化专家')).toBeInTheDocument()
    expect(screen.getByText(mockProps.subtitle)).toBeInTheDocument()
  })

  it('renders CTA buttons with correct text', () => {
    render(<HeroSection {...mockProps} />)
    
    expect(screen.getByRole('button', { name: /免费分析/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /查看案例/i })).toBeInTheDocument()
  })

  it('renders feature tags', () => {
    render(<HeroSection {...mockProps} />)
    
    expect(screen.getByText('AI驱动')).toBeInTheDocument()
    expect(screen.getByText('智能优化')).toBeInTheDocument()
    expect(screen.getByText('数据洞察')).toBeInTheDocument()
    expect(screen.getByText('效果保证')).toBeInTheDocument()
  })

  it('renders scroll indicator', () => {
    render(<HeroSection {...mockProps} />)
    
    expect(screen.getByText('向下滚动了解更多')).toBeInTheDocument()
  })

  it('has proper semantic structure', () => {
    render(<HeroSection {...mockProps} />)
    
    const section = screen.getByRole('region')
    expect(section).toHaveClass('min-h-screen')
    
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
  })

  it('renders canvas for particle background', () => {
    const { container } = render(<HeroSection {...mockProps} />)
    
    const canvas = container.querySelector('canvas')
    expect(canvas).toBeInTheDocument()
    expect(canvas).toHaveClass('absolute', 'inset-0')
  })

  it('handles different button variants', () => {
    const customProps = {
      ...mockProps,
      ctaButtons: [
        { text: '主要按钮', href: '/test', variant: 'primary' as const },
        { text: '次要按钮', href: '/test', variant: 'secondary' as const },
        { text: '轮廓按钮', href: '/test', variant: 'outline' as const }
      ]
    }
    
    render(<HeroSection {...customProps} />)
    
    expect(screen.getByRole('button', { name: /主要按钮/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /次要按钮/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /轮廓按钮/i })).toBeInTheDocument()
  })
})