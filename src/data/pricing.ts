import { PricingPlan } from '@/lib/types';

export const pricingPlans: PricingPlan[] = [
  {
    name: '基础报告',
    price: '¥399',
    period: '一次性',
    features: [
      '网站SEO基础分析',
      '关键词排名检测',
      '技术问题识别',
      '基础优化建议',
      '竞争对手简要分析',
      '7天内交付报告',
      '邮件支持'
    ],
    highlighted: false,
    ctaText: '立即购买',
    ctaLink: '/contact?plan=basic'
  },
  {
    name: '完整报告',
    price: '¥7,999',
    period: '一次性',
    features: [
      '全面SEO深度分析',
      '详细关键词策略规划',
      '完整技术SEO审计',
      '内容优化详细建议',
      '深度竞争对手分析',
      '用户体验分析报告',
      '本地SEO优化建议',
      '移动端优化分析',
      '链接建设策略',
      '3-5个工作日交付',
      '电话+邮件支持',
      '30天内免费修订'
    ],
    highlighted: true,
    ctaText: '立即购买',
    ctaLink: '/contact?plan=premium'
  },
  {
    name: '月度服务',
    price: '¥12,999',
    period: '每月',
    features: [
      '包含完整报告所有功能',
      '每月SEO策略更新',
      '关键词排名监控',
      '月度优化执行',
      '内容创作建议',
      '技术问题持续修复',
      '月度进展报告',
      '专属客户经理',
      '优先技术支持',
      '季度策略评估'
    ],
    highlighted: false,
    ctaText: '联系咨询',
    ctaLink: '/contact?plan=monthly'
  },
  {
    name: '企业定制',
    price: '联系报价',
    period: '按需定制',
    features: [
      '个性化SEO解决方案',
      '多网站统一管理',
      '高级数据分析',
      'API接口集成',
      '白标服务支持',
      '专业团队驻场',
      '7×24小时技术支持',
      '定制开发需求',
      '培训和知识转移',
      'SLA服务保障'
    ],
    highlighted: false,
    ctaText: '联系客服',
    ctaLink: '/contact?plan=enterprise'
  }
];

export const addOnServices = [
  {
    name: '加急服务',
    description: '24-48小时内完成报告',
    price: '+¥1,000',
    applicable: ['basic', 'premium']
  },
  {
    name: '电话咨询',
    description: '1小时专家电话咨询',
    price: '¥800',
    applicable: ['basic', 'premium', 'monthly']
  },
  {
    name: '现场培训',
    description: '团队SEO知识培训',
    price: '¥5,000/天',
    applicable: ['monthly', 'enterprise']
  },
  {
    name: '竞品监控',
    description: '持续竞争对手监控服务',
    price: '¥2,000/月',
    applicable: ['monthly', 'enterprise']
  }
];

export const faqs = [
  {
    question: '基础报告和完整报告有什么区别？',
    answer: '基础报告提供网站SEO现状的概览分析，适合初步了解网站问题。完整报告则提供深度的分析和详细的优化策略，包含更全面的竞争对手分析、用户体验评估等，适合需要制定完整SEO策略的企业。'
  },
  {
    question: '报告交付后是否提供技术支持？',
    answer: '基础报告包含7天邮件支持，完整报告包含30天邮件和电话支持。月度服务和企业定制方案提供持续的技术支持。'
  },
  {
    question: '是否支持退款？',
    answer: '我们提供7天无理由退款保证。如果您对报告质量不满意，可以在收到报告后7天内申请全额退款。'
  },
  {
    question: '可以先试用吗？',
    answer: '我们提供免费的网站SEO初步检测服务，您可以先体验我们的分析质量。如需更详细的分析，建议选择基础报告或完整报告。'
  },
  {
    question: '企业定制方案包含哪些服务？',
    answer: '企业定制方案根据您的具体需求量身定制，可能包括多网站管理、API集成、专业团队驻场、定制开发等服务。具体方案和价格需要联系我们的销售团队详细沟通。'
  },
  {
    question: '支持哪些付款方式？',
    answer: '我们支持支付宝、微信支付、银行转账、对公转账等多种付款方式。企业客户还可以申请月结或季结付款。'
  }
];

export function getPlanByName(name: string): PricingPlan | undefined {
  return pricingPlans.find(plan => plan.name === name);
}