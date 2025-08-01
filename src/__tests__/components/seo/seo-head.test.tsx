import { render } from '@/__tests__/utils/test-utils'
import { SEOHead } from '@/components/seo/seo-head'

// Mock Next.js Head component
jest.mock('next/head', () => {
  return function Head({ children }: { children: React.ReactNode }) {
    return <div data-testid="head">{children}</div>
  }
})

describe('SEOHead Component', () => {
  const defaultProps = {
    title: 'Test Page',
    description: 'This is a test page description',
    keywords: ['test', 'seo', 'page'],
    ogImage: '/test-image.jpg',
    canonicalUrl: 'https://example.com/test'
  }

  it('renders with required props', () => {
    const { container } = render(<SEOHead {...defaultProps} />)
    
    expect(container.querySelector('[data-testid="head"]')).toBeInTheDocument()
  })

  it('renders title correctly', () => {
    const { container } = render(<SEOHead {...defaultProps} />)
    
    const titleElement = container.querySelector('title')
    expect(titleElement).toHaveTextContent('Test Page | AISP')
  })

  it('renders meta description', () => {
    const { container } = render(<SEOHead {...defaultProps} />)
    
    const metaDescription = container.querySelector('meta[name="description"]')
    expect(metaDescription).toHaveAttribute('content', defaultProps.description)
  })

  it('renders meta keywords', () => {
    const { container } = render(<SEOHead {...defaultProps} />)
    
    const metaKeywords = container.querySelector('meta[name="keywords"]')
    expect(metaKeywords).toHaveAttribute('content', 'test,seo,page')
  })

  it('renders Open Graph meta tags', () => {
    const { container } = render(<SEOHead {...defaultProps} />)
    
    const ogTitle = container.querySelector('meta[property="og:title"]')
    const ogDescription = container.querySelector('meta[property="og:description"]')
    const ogImage = container.querySelector('meta[property="og:image"]')
    
    expect(ogTitle).toHaveAttribute('content', defaultProps.title)
    expect(ogDescription).toHaveAttribute('content', defaultProps.description)
    expect(ogImage).toHaveAttribute('content', defaultProps.ogImage)
  })

  it('renders Twitter Card meta tags', () => {
    const { container } = render(<SEOHead {...defaultProps} />)
    
    const twitterCard = container.querySelector('meta[name="twitter:card"]')
    const twitterTitle = container.querySelector('meta[name="twitter:title"]')
    const twitterDescription = container.querySelector('meta[name="twitter:description"]')
    
    expect(twitterCard).toHaveAttribute('content', 'summary_large_image')
    expect(twitterTitle).toHaveAttribute('content', defaultProps.title)
    expect(twitterDescription).toHaveAttribute('content', defaultProps.description)
  })

  it('renders canonical URL', () => {
    const { container } = render(<SEOHead {...defaultProps} />)
    
    const canonicalLink = container.querySelector('link[rel="canonical"]')
    expect(canonicalLink).toHaveAttribute('href', defaultProps.canonicalUrl)
  })

  it('renders with minimal props', () => {
    const minimalProps = {
      title: 'Minimal Page',
      description: 'Minimal description'
    }
    
    const { container } = render(<SEOHead {...minimalProps} />)
    
    const titleElement = container.querySelector('title')
    expect(titleElement).toHaveTextContent('Minimal Page | AISP')
  })

  it('handles empty keywords array', () => {
    const propsWithEmptyKeywords = {
      ...defaultProps,
      keywords: []
    }
    
    const { container } = render(<SEOHead {...propsWithEmptyKeywords} />)
    
    const metaKeywords = container.querySelector('meta[name="keywords"]')
    expect(metaKeywords).toHaveAttribute('content', '')
  })
})