import dynamic from 'next/dynamic';

// 预加载组件
export function preloadComponent(importFn: () => Promise<unknown>) {
  if (typeof window !== 'undefined') {
    // 在浏览器中预加载
    importFn().catch(() => {
      // 忽略预加载错误
    });
  }
}

// 懒加载非关键组件
export const LazyContactForm = dynamic(
  () => import('@/components/sections/contact-form').then(mod => ({ default: mod.ContactForm })),
  { ssr: false }
);

export const LazyPricingCard = dynamic(
  () => import('@/components/sections/pricing-card').then(mod => ({ default: mod.PricingCard }))
);

export const LazyArticleCard = dynamic(
  () => import('@/components/sections/article-card').then(mod => ({ default: mod.ArticleCard }))
);

export const LazyCaseCard = dynamic(
  () => import('@/components/sections/case-card').then(mod => ({ default: mod.CaseCard }))
);