import React, { ReactElement } from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { ErrorBoundary } from '@/components/error/error-boundary'

// Custom render function that includes providers
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ErrorBoundary>
      {children}
    </ErrorBoundary>
  )
}

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options })

export * from '@testing-library/react'
export { customRender as render }

// Mock data helpers
export const mockService = {
  id: 'test-service',
  name: '测试服务',
  slug: 'test-service',
  description: '这是一个测试服务',
  longDescription: '这是一个详细的测试服务描述',
  icon: 'search',
  features: ['功能1', '功能2', '功能3'],
  benefits: ['优势1', '优势2'],
  useCases: [
    {
      title: '用例1',
      description: '用例描述',
      industry: '测试行业'
    }
  ],
  pricing: {
    startingPrice: '¥999',
    pricingModel: '按月订阅'
  },
  relatedCases: ['case-1']
}

export const mockArticle = {
  id: 'test-article',
  title: '测试文章',
  slug: 'test-article',
  excerpt: '这是一个测试文章摘要',
  content: '这是测试文章的内容',
  author: {
    name: '测试作者',
    avatar: '/test-avatar.jpg',
    bio: '测试作者简介'
  },
  publishedAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
  category: 'tech' as const,
  tags: ['测试', '技术'],
  featuredImage: '/test-image.jpg',
  readingTime: 5,
  seo: {
    metaTitle: '测试文章标题',
    metaDescription: '测试文章描述',
    keywords: ['测试', '关键词']
  }
}

export const mockCaseStudy = {
  id: 'test-case',
  title: '测试案例',
  slug: 'test-case',
  client: {
    name: '测试客户',
    logo: '/test-logo.png',
    industry: '测试行业',
    size: '中型企业'
  },
  challenge: '测试挑战',
  solution: '测试解决方案',
  implementation: ['步骤1', '步骤2'],
  results: [
    {
      metric: '测试指标',
      before: '优化前',
      after: '优化后',
      improvement: '+100%'
    }
  ],
  testimonial: {
    quote: '测试评价',
    author: '测试客户',
    position: '测试职位'
  },
  images: ['/test-image.jpg'],
  technologies: ['技术1', '技术2'],
  duration: '3个月',
  featured: true
}

// Test helpers
export const waitForLoadingToFinish = () => 
  new Promise(resolve => setTimeout(resolve, 0))

export const createMockIntersectionObserver = () => {
  const mockIntersectionObserver = jest.fn()
  mockIntersectionObserver.mockReturnValue({
    observe: () => null,
    unobserve: () => null,
    disconnect: () => null
  })
  window.IntersectionObserver = mockIntersectionObserver
  return mockIntersectionObserver
}