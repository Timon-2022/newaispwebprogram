import { render, screen } from '@/__tests__/utils/test-utils'
import { ServiceCard } from '@/components/sections/service-card'

const mockService = {
  title: 'AI搜索优化',
  description: '利用人工智能技术提供搜索引擎优化服务',
  icon: 'search',
  features: ['智能关键词分析', '自动化内容优化', '竞争对手分析'],
  link: '/services/ai-seo',
  price: '¥9,999',
  highlighted: false
}

describe('ServiceCard Component', () => {
  it('renders service information correctly', () => {
    render(<ServiceCard {...mockService} />)
    
    expect(screen.getByText('AI搜索优化')).toBeInTheDocument()
    expect(screen.getByText('利用人工智能技术提供搜索引擎优化服务')).toBeInTheDocument()
    expect(screen.getByText('¥9,999')).toBeInTheDocument()
  })

  it('renders all features', () => {
    render(<ServiceCard {...mockService} />)
    
    mockService.features.forEach(feature => {
      expect(screen.getByText(feature)).toBeInTheDocument()
    })
  })

  it('renders learn more button with correct link', () => {
    render(<ServiceCard {...mockService} />)
    
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/services/ai-seo')
    expect(screen.getByText('了解详情')).toBeInTheDocument()
  })

  it('applies highlighted styles when highlighted prop is true', () => {
    render(<ServiceCard {...mockService} highlighted={true} />)
    
    const card = screen.getByText('AI搜索优化').closest('.ring-2')
    expect(card).toBeInTheDocument()
  })

  it('shows highlighted styling when highlighted', () => {
    const { container } = render(<ServiceCard {...mockService} highlighted={true} />)
    
    // Check for highlighted styling
    const card = container.querySelector('.ring-2.ring-primary-500')
    expect(card).toBeInTheDocument()
  })

  it('renders without price when not provided', () => {
    const serviceWithoutPrice = { ...mockService }
    delete serviceWithoutPrice.price
    
    render(<ServiceCard {...serviceWithoutPrice} />)
    
    expect(screen.queryByText('¥9,999')).not.toBeInTheDocument()
  })
})