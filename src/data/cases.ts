import { CaseStudy } from '@/lib/types';

export const cases: CaseStudy[] = [
  {
    id: 'case-1',
    title: '电商平台SEO优化：流量提升300%',
    slug: 'ecommerce-seo-optimization',
    client: {
      name: '优品商城',
      logo: '/images/clients/youpin-logo.png',
      industry: '电子商务',
      size: '中型企业'
    },
    challenge: '优品商城是一家专注于数码产品的电商平台，面临着激烈的市场竞争。网站在搜索引擎中的排名较低，自然流量不足，转化率有待提升。主要挑战包括：关键词排名靠后、产品页面SEO不够优化、竞争对手占据主要搜索位置。',
    solution: '我们为优品商城制定了全面的AI驱动SEO优化策略，包括智能关键词分析、产品页面优化、内容营销策略和技术SEO改进。',
    implementation: [
      '进行全面的网站SEO审计，识别优化机会',
      '使用AI工具分析竞争对手策略和关键词机会',
      '优化产品页面标题、描述和结构化数据',
      '创建高质量的产品评测和购买指南内容',
      '改进网站技术性能和移动端体验',
      '建立内外链策略提升域名权威性'
    ],
    results: [
      {
        metric: '自然流量',
        before: '5,000/月',
        after: '20,000/月',
        improvement: '+300%'
      },
      {
        metric: '关键词排名',
        before: '平均第3页',
        after: '平均第1页',
        improvement: '+200%'
      },
      {
        metric: '转化率',
        before: '1.2%',
        after: '2.8%',
        improvement: '+133%'
      },
      {
        metric: '销售额',
        before: '50万/月',
        after: '150万/月',
        improvement: '+200%'
      }
    ],
    testimonial: {
      quote: 'AISP的AI搜索优化服务超出了我们的预期。不仅流量大幅提升，更重要的是转化质量明显改善，ROI非常可观。',
      author: '张总',
      position: '优品商城CEO'
    },
    images: [
      '/images/cases/case-1-before.png',
      '/images/cases/case-1-after.png',
      '/images/cases/case-1-analytics.png'
    ],
    technologies: ['AI关键词分析', '智能内容优化', '技术SEO', '数据分析'],
    duration: '6个月',
    featured: true
  },
  {
    id: 'case-2',
    title: '企业官网品牌词排名第一',
    slug: 'corporate-brand-seo',
    client: {
      name: '创新科技',
      logo: '/images/clients/innovation-logo.png',
      industry: '科技服务',
      size: '大型企业'
    },
    challenge: '创新科技作为行业领先的科技服务公司，在品牌知名度和线上影响力方面面临挑战。公司官网在品牌相关关键词搜索中排名不理想，影响了品牌形象和业务获取。',
    solution: '我们采用综合性的品牌SEO策略，结合AI技术进行精准的关键词定位和内容优化，全面提升品牌在搜索引擎中的表现。',
    implementation: [
      '品牌关键词全面分析和竞争对手研究',
      '官网架构优化和用户体验改进',
      '创建权威性的行业内容和思想领导力文章',
      '建立完善的内链结构和信息架构',
      '优化本地SEO和企业知识图谱',
      '实施声誉管理和正面内容策略'
    ],
    results: [
      {
        metric: '品牌词排名',
        before: '第2-3页',
        after: '第1名',
        improvement: '+1000%'
      },
      {
        metric: '品牌搜索量',
        before: '1,000/月',
        after: '8,000/月',
        improvement: '+700%'
      },
      {
        metric: '官网访问量',
        before: '10,000/月',
        after: '45,000/月',
        improvement: '+350%'
      },
      {
        metric: '商务咨询',
        before: '20/月',
        after: '120/月',
        improvement: '+500%'
      }
    ],
    testimonial: {
      quote: '通过AISP的专业服务，我们的品牌在行业内的影响力显著提升，客户主动咨询量大幅增加。',
      author: '李总',
      position: '创新科技市场总监'
    },
    images: [
      '/images/cases/case-2-ranking.png',
      '/images/cases/case-2-traffic.png'
    ],
    technologies: ['品牌SEO', 'AI内容策略', '声誉管理', '本地SEO'],
    duration: '4个月',
    featured: true
  },
  {
    id: 'case-3',
    title: '内容营销驱动B2B获客增长',
    slug: 'b2b-content-marketing',
    client: {
      name: '智能制造',
      logo: '/images/clients/smart-manufacturing-logo.png',
      industry: '制造业',
      size: '中型企业'
    },
    challenge: '智能制造公司在B2B市场中面临获客成本高、转化周期长的问题。传统的营销方式效果有限，需要通过内容营销建立行业权威性并吸引潜在客户。',
    solution: '我们设计了以AI内容生成为核心的B2B内容营销策略，通过高质量的行业内容建立思想领导力，并通过SEO优化提升内容的搜索可见性。',
    implementation: [
      '行业关键词和用户需求深度分析',
      '制定内容营销策略和编辑日历',
      '使用AI工具创建高质量的技术文章和白皮书',
      '优化内容的SEO表现和搜索排名',
      '建立内容分发和推广渠道',
      '设置转化跟踪和效果监控'
    ],
    results: [
      {
        metric: '内容流量',
        before: '500/月',
        after: '5,000/月',
        improvement: '+900%'
      },
      {
        metric: '潜在客户',
        before: '10/月',
        after: '80/月',
        improvement: '+700%'
      },
      {
        metric: '获客成本',
        before: '¥5,000',
        after: '¥1,200',
        improvement: '-76%'
      },
      {
        metric: '成交转化',
        before: '2/月',
        after: '15/月',
        improvement: '+650%'
      }
    ],
    testimonial: {
      quote: 'AI驱动的内容营销策略帮助我们在行业内建立了权威地位，获客质量和效率都有了质的提升。',
      author: '王总',
      position: '智能制造销售总监'
    },
    images: [
      '/images/cases/case-3-content.png',
      '/images/cases/case-3-leads.png'
    ],
    technologies: ['AI内容生成', '内容SEO', 'B2B营销', '转化优化'],
    duration: '8个月',
    featured: false
  },
  {
    id: 'case-4',
    title: '多语言网站国际化SEO',
    slug: 'multilingual-international-seo',
    client: {
      name: '全球贸易',
      logo: '/images/clients/global-trade-logo.png',
      industry: '国际贸易',
      size: '大型企业'
    },
    challenge: '全球贸易公司计划拓展国际市场，需要将网站优化为多语言版本，并在不同国家和地区的搜索引擎中获得良好排名。面临的挑战包括多语言SEO策略、本地化内容优化、国际搜索引擎适配等。',
    solution: '我们提供了全面的国际化SEO解决方案，包括多语言网站架构设计、本地化内容策略、国际搜索引擎优化和跨文化营销策略。',
    implementation: [
      '多语言网站技术架构设计和实施',
      '目标市场搜索行为和关键词研究',
      '本地化内容创建和文化适配',
      '国际搜索引擎（Google、百度、Yandex）优化',
      '本地链接建设和权威性提升',
      '多地区性能监控和效果分析'
    ],
    results: [
      {
        metric: '国际流量',
        before: '1,000/月',
        after: '25,000/月',
        improvement: '+2400%'
      },
      {
        metric: '覆盖国家',
        before: '3个',
        after: '15个',
        improvement: '+400%'
      },
      {
        metric: '国际询盘',
        before: '5/月',
        after: '150/月',
        improvement: '+2900%'
      },
      {
        metric: '海外订单',
        before: '¥100万/月',
        after: '¥800万/月',
        improvement: '+700%'
      }
    ],
    testimonial: {
      quote: 'AISP的国际化SEO服务帮助我们成功进入了多个海外市场，国际业务增长超出预期。',
      author: '陈总',
      position: '全球贸易国际业务总监'
    },
    images: [
      '/images/cases/case-4-global.png',
      '/images/cases/case-4-markets.png'
    ],
    technologies: ['多语言SEO', '国际化优化', '本地化策略', '跨境营销'],
    duration: '12个月',
    featured: false
  }
];

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return cases.find(caseStudy => caseStudy.slug === slug);
}

export function getCaseById(id: string): CaseStudy | undefined {
  return cases.find(caseStudy => caseStudy.id === id);
}

export function getFeaturedCases(): CaseStudy[] {
  return cases.filter(caseStudy => caseStudy.featured);
}

export function getCasesByIndustry(industry: string): CaseStudy[] {
  return cases.filter(caseStudy => caseStudy.client.industry === industry);
}