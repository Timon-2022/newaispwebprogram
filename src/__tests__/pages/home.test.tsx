import { render, screen } from '@/__tests__/utils/test-utils'
import Home from '@/app/page'

// Mock the data modules
jest.mock('@/data/services', () => ({
  services: [
    {
      id: 'service-1',
      name: '测试服务1',
      slug: 'test-service-1',
      description: '测试服务描述1',
      icon: 'search',
      features: ['功能1', '功能2', '功能3', '功能4', '功能5']
    },
    {
      id: 'service-2',
      name: '测试服务2',
      slug: 'test-service-2',
      description: '测试服务描述2',
      icon: 'search',
      features: ['功能A', '功能B', '功能C', '功能D']
    }
  ]
}))

jest.mock('@/data/cases', () => ({
  getFeaturedCases: () => [
    {
      id: 'case-1',
      title: '测试案例1',
      slug: 'test-case-1',
      client: {
        name: '测试客户1',
        logo: '/test-logo-1.png',
        industry: '测试行业',
        size: '中型企业'
      },
      challenge: '测试挑战',
      solution: '测试解决方案',
      results: [
        {
          metric: '测试指标',
          before: '优化前',
          after: '优化后',
          improvement: '+100%'
        }
      ],
      featured: true
    },
    {
      id: 'case-2',
      title: '测试案例2',
      slug: 'test-case-2',
      client: {
        name: '测试客户2',
        logo: '/test-logo-2.png',
        industry: '测试行业2',
        size: '大型企业'
      },
      challenge: '测试挑战2',
      solution: '测试解决方案2',
      results: [],
      featured: true
    }
  ]
}))

jest.mock('@/data/news', () => ({
  getFeaturedArticles: (count: number) => [
    {
      id: 'article-1',
      title: '测试文章1',
      slug: 'test-article-1',
      excerpt: '测试文章摘要1',
      author: {
        name: '测试作者1',
        avatar: '/test-avatar-1.jpg'
      },
      publishedAt: new Date('2024-01-01'),
      category: 'tech' as const,
      featuredImage: '/test-image-1.jpg',
      readingTime: 5
    },
    {
      id: 'article-2',
      title: '测试文章2',
      slug: 'test-article-2',
      excerpt: '测试文章摘要2',
      author: {
        name: '测试作者2',
        avatar: '/test-avatar-2.jpg'
      },
      publishedAt: new Date('2024-01-02'),
      category: 'industry' as const,
      featuredImage: '/test-image-2.jpg',
      readingTime: 3
    },
    {
      id: 'article-3',
      title: '测试文章3',
      slug: 'test-article-3',
      excerpt: '测试文章摘要3',
      author: {
        name: '测试作者3',
        avatar: '/test-avatar-3.jpg'
      },
      publishedAt: new Date('2024-01-03'),
      category: 'company' as const,
      featuredImage: '/test-image-3.jpg',
      readingTime: 7
    }
  ].slice(0, count)
}))

// Mock components that have complex animations or external dependencies
jest.mock('@/components/sections/hero-section', () => ({
  HeroSection: ({ title, subtitle }: any) => (
    <div data-testid="hero-section">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  )
}))

jest.mock('@/components/sections/stats-section', () => ({
  StatsSection: () => <div data-testid="stats-section">Stats Section</div>
}))

jest.mock('@/components/sections/service-card', () => ({
  ServiceCard: ({ title, description }: any) => (
    <div data-testid="service-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}))

jest.mock('@/components/sections/case-card', () => ({
  CaseCard: ({ caseStudy }: any) => (
    <div data-testid="case-card">
      <h3>{caseStudy.title}</h3>
      <p>{caseStudy.client.name}</p>
    </div>
  )
}))

jest.mock('@/components/sections/article-card', () => ({
  ArticleCard: ({ article }: any) => (
    <div data-testid="article-card">
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
    </div>
  )
}))

describe('Home Page', () => {
  it('renders hero section with correct props', () => {
    render(<Home />)
    
    const heroSection = screen.getByTestId('hero-section')
    expect(heroSection).toBeInTheDocument()
    expect(screen.getByText('AI搜索 优化专家')).toBeInTheDocument()
    expect(screen.getByText(/利用人工智能技术/)).toBeInTheDocument()
  })

  it('renders stats section', () => {
    render(<Home />)
    
    expect(screen.getByTestId('stats-section')).toBeInTheDocument()
  })

  it('renders featured cases section', () => {
    render(<Home />)
    
    expect(screen.getByText('成功案例')).toBeInTheDocument()
    expect(screen.getByText(/看看我们如何帮助不同行业的企业/)).toBeInTheDocument()
    
    // Should render 2 featured cases
    const caseCards = screen.getAllByTestId('case-card')
    expect(caseCards).toHaveLength(2)
    
    expect(screen.getByText('测试案例1')).toBeInTheDocument()
    expect(screen.getByText('测试案例2')).toBeInTheDocument()
  })

  it('renders services section', () => {
    render(<Home />)
    
    expect(screen.getByText('我们的核心服务')).toBeInTheDocument()
    expect(screen.getByText(/基于人工智能技术的专业SEO服务/)).toBeInTheDocument()
    
    // Should render all services
    const serviceCards = screen.getAllByTestId('service-card')
    expect(serviceCards).toHaveLength(2)
    
    expect(screen.getByText('测试服务1')).toBeInTheDocument()
    expect(screen.getByText('测试服务2')).toBeInTheDocument()
  })

  it('renders latest news section', () => {
    render(<Home />)
    
    expect(screen.getByText('最新资讯')).toBeInTheDocument()
    expect(screen.getByText(/获取最新的AI搜索优化技术动态/)).toBeInTheDocument()
    
    // Should render 3 featured articles
    const articleCards = screen.getAllByTestId('article-card')
    expect(articleCards).toHaveLength(3)
    
    expect(screen.getByText('测试文章1')).toBeInTheDocument()
    expect(screen.getByText('测试文章2')).toBeInTheDocument()
    expect(screen.getByText('测试文章3')).toBeInTheDocument()
  })

  it('renders navigation links to other pages', () => {
    render(<Home />)
    
    // Check for "查看所有" buttons
    const viewAllButtons = screen.getAllByText(/查看所有/)
    expect(viewAllButtons).toHaveLength(3) // cases, services, articles
    
    expect(screen.getByText('查看所有案例')).toBeInTheDocument()
    expect(screen.getByText('查看所有服务')).toBeInTheDocument()
    expect(screen.getByText('查看所有文章')).toBeInTheDocument()
  })

  it('has proper semantic structure', () => {
    render(<Home />)
    
    // Check for main sections
    const sections = screen.getAllByRole('region')
    expect(sections.length).toBeGreaterThan(0)
    
    // Check for headings hierarchy
    const mainHeadings = screen.getAllByRole('heading', { level: 2 })
    expect(mainHeadings).toHaveLength(3) // 成功案例, 我们的核心服务, 最新资讯
  })

  it('renders with proper layout structure', () => {
    const { container } = render(<Home />)
    
    // Should have main container div
    const mainDiv = container.firstChild
    expect(mainDiv).toBeInTheDocument()
    
    // Should contain multiple sections
    const sections = container.querySelectorAll('section')
    expect(sections.length).toBeGreaterThan(0)
  })
})