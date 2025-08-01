import { NewsArticle, CaseStudy, Service } from './types';

// 基础组织信息
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "AISP",
  "description": "专注于AI搜索优化的科技公司，为企业提供智能化的搜索引擎优化解决方案",
  "url": "https://aisp.com",
  "logo": "https://aisp.com/images/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+86-400-123-4567",
    "contactType": "customer service",
    "availableLanguage": ["Chinese", "English"]
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "科技园区创新大厦",
    "addressLocality": "朝阳区",
    "addressRegion": "北京市",
    "addressCountry": "CN"
  },
  "sameAs": [
    "https://weibo.com/aisp",
    "https://www.linkedin.com/company/aisp"
  ]
};

// 网站信息
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "AISP",
  "url": "https://aisp.com",
  "description": "AI搜索优化专家，提供专业的SEO服务和解决方案",
  "publisher": organizationSchema,
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://aisp.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

// 面包屑导航
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

// 文章结构化数据
export function generateArticleSchema(article: NewsArticle, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.excerpt,
    "image": article.featuredImage,
    "author": {
      "@type": "Person",
      "name": article.author.name,
      "description": article.author.bio
    },
    "publisher": organizationSchema,
    "datePublished": article.publishedAt.toISOString(),
    "dateModified": article.updatedAt.toISOString(),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    },
    "keywords": article.tags.join(", "),
    "articleSection": article.category,
    "wordCount": Math.ceil(article.content.length / 5), // 估算字数
    "timeRequired": `PT${article.readingTime}M`
  };
}

// 服务结构化数据
export function generateServiceSchema(service: Service, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.longDescription,
    "provider": organizationSchema,
    "serviceType": "SEO优化服务",
    "areaServed": "CN",
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": url,
      "serviceSmsNumber": "+86-400-123-4567"
    },
    "offers": {
      "@type": "Offer",
      "price": service.pricing.startingPrice.replace(/[^\d]/g, ''),
      "priceCurrency": "CNY",
      "description": service.pricing.pricingModel
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "SEO服务功能",
      "itemListElement": service.features.map((feature) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": feature
        }
      }))
    }
  };
}

// 案例研究结构化数据
export function generateCaseStudySchema(caseStudy: CaseStudy, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": url,
    "headline": caseStudy.title,
    "description": caseStudy.challenge,
    "author": organizationSchema,
    "publisher": organizationSchema,
    "about": {
      "@type": "Organization",
      "name": caseStudy.client.name,
      "industry": caseStudy.client.industry
    },
    "mentions": caseStudy.technologies.map(tech => ({
      "@type": "Thing",
      "name": tech
    })),
    "mainEntity": {
      "@type": "Project",
      "name": caseStudy.title,
      "description": caseStudy.solution,
      "result": caseStudy.results.map(result => ({
        "@type": "QuantitativeValue",
        "name": result.metric,
        "value": result.after,
        "description": `从 ${result.before} 提升到 ${result.after}，改善 ${result.improvement}`
      }))
    }
  };
}

// FAQ结构化数据
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

// 产品/服务评价
export function generateReviewSchema(reviews: Array<{
  rating: number;
  author: string;
  reviewBody: string;
  datePublished: string;
}>) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "AISP SEO服务",
    "description": "专业的AI搜索引擎优化服务",
    "brand": organizationSchema,
    "review": reviews.map(review => ({
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": review.rating,
        "bestRating": 5
      },
      "author": {
        "@type": "Person",
        "name": review.author
      },
      "reviewBody": review.reviewBody,
      "datePublished": review.datePublished
    })),
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length,
      "reviewCount": reviews.length,
      "bestRating": 5,
      "worstRating": 1
    }
  };
}

// 本地商业信息
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "AISP",
  "description": "AI搜索优化专家",
  "url": "https://aisp.com",
  "telephone": "+86-400-123-4567",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "科技园区创新大厦",
    "addressLocality": "朝阳区",
    "addressRegion": "北京市",
    "postalCode": "100000",
    "addressCountry": "CN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "39.9042",
    "longitude": "116.4074"
  },
  "openingHours": "Mo-Fr 09:00-18:00",
  "priceRange": "¥¥¥",
  "servedCuisine": "SEO服务",
  "hasMap": "https://maps.google.com/?q=北京市朝阳区科技园区创新大厦"
};