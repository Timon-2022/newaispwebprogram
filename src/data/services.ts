import { Service } from '@/lib/types';

export const services: Service[] = [
  {
    id: 'ai-seo-optimization',
    name: 'AI搜索引擎优化',
    slug: 'ai-seo-optimization',
    description: '利用人工智能技术，为您的网站提供智能化的SEO优化方案',
    longDescription: '我们的AI搜索引擎优化服务结合了机器学习算法和大数据分析，能够自动识别搜索趋势、优化关键词策略，并实时调整SEO策略以获得最佳搜索排名效果。',
    icon: 'search',
    features: [
      '智能关键词分析与推荐',
      '自动化内容优化',
      '竞争对手分析',
      '搜索趋势预测',
      '实时排名监控'
    ],
    benefits: [
      '提升搜索排名效果',
      '降低SEO运营成本',
      '提高转化率',
      '增强品牌曝光度'
    ],
    useCases: [
      {
        title: '电商网站优化',
        description: '为电商平台提供产品页面和分类页面的智能SEO优化',
        industry: '电子商务'
      },
      {
        title: '企业官网优化',
        description: '帮助企业官网提升品牌关键词搜索排名',
        industry: '企业服务'
      }
    ],
    pricing: {
      startingPrice: '¥9,999',
      pricingModel: '按月订阅'
    },
    relatedCases: ['case-1', 'case-2']
  },
  {
    id: 'content-intelligence',
    name: '智能内容生成',
    slug: 'content-intelligence',
    description: '基于AI的内容创作和优化服务，提升内容质量和搜索表现',
    longDescription: '通过自然语言处理和深度学习技术，我们的智能内容生成服务能够创作高质量、SEO友好的内容，同时确保内容的原创性和相关性。',
    icon: 'edit',
    features: [
      'AI内容创作',
      '内容质量评估',
      '多语言内容生成',
      '内容个性化推荐',
      '内容效果分析'
    ],
    benefits: [
      '提高内容创作效率',
      '保证内容质量一致性',
      '降低内容制作成本',
      '增强用户参与度'
    ],
    useCases: [
      {
        title: '博客内容创作',
        description: '为企业博客自动生成高质量的行业相关文章',
        industry: '内容营销'
      },
      {
        title: '产品描述优化',
        description: '为电商产品生成吸引人且SEO友好的产品描述',
        industry: '电子商务'
      }
    ],
    pricing: {
      startingPrice: '¥6,999',
      pricingModel: '按使用量计费'
    },
    relatedCases: ['case-3', 'case-4']
  },
  {
    id: 'data-analytics',
    name: '数据分析服务',
    slug: 'data-analytics',
    description: '深度数据分析，为您的SEO策略提供科学依据',
    longDescription: '通过先进的数据分析技术，我们为企业提供全面的SEO数据洞察，包括搜索趋势分析、用户行为分析、竞争对手分析等，帮助制定更精准的优化策略。',
    icon: 'chart',
    features: [
      '搜索数据深度分析',
      '用户行为追踪分析',
      '竞争对手监控',
      '效果监控报告',
      'ROI分析评估'
    ],
    benefits: [
      '数据驱动决策',
      '精准策略制定',
      '效果可视化展示',
      '持续优化改进'
    ],
    useCases: [
      {
        title: '网站流量分析',
        description: '全面分析网站流量来源、用户行为和转化路径',
        industry: '电子商务'
      },
      {
        title: '关键词效果分析',
        description: '监控关键词排名变化和搜索量趋势',
        industry: '内容营销'
      }
    ],
    pricing: {
      startingPrice: '¥4,999',
      pricingModel: '按月订阅'
    },
    relatedCases: ['case-5', 'case-6']
  },
  {
    id: 'technical-consulting',
    name: '技术咨询服务',
    slug: 'technical-consulting',
    description: '专业的SEO技术咨询，解决复杂的优化问题',
    longDescription: '我们的技术专家团队提供一对一的SEO技术咨询服务，帮助企业解决网站技术问题、制定长期优化策略，并提供专业的实施指导。',
    icon: 'zap',
    features: [
      '网站技术审计',
      'SEO策略规划',
      '技术问题诊断',
      '优化方案制定',
      '实施指导培训'
    ],
    benefits: [
      '专家一对一指导',
      '定制化解决方案',
      '快速问题解决',
      '长期战略规划'
    ],
    useCases: [
      {
        title: '网站重构优化',
        description: '为网站重构项目提供SEO技术指导',
        industry: '企业服务'
      },
      {
        title: '国际化SEO',
        description: '为企业出海提供多语言SEO咨询',
        industry: '跨境电商'
      }
    ],
    pricing: {
      startingPrice: '¥12,999',
      pricingModel: '按项目计费'
    },
    relatedCases: ['case-7', 'case-8']
  }
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(service => service.slug === slug);
}

export function getServiceById(id: string): Service | undefined {
  return services.find(service => service.id === id);
}