export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    bio: string;
  };
  publishedAt: Date;
  updatedAt: Date;
  category: 'news' | 'tech' | 'insights';
  tags: string[];
  featuredImage: string;
  readingTime: number;
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
}

export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  client: {
    name: string;
    logo: string;
    industry: string;
    size: string;
  };
  challenge: string;
  solution: string;
  implementation: string[];
  results: Array<{
    metric: string;
    before: string;
    after: string;
    improvement: string;
  }>;
  testimonial: {
    quote: string;
    author: string;
    position: string;
  };
  images: string[];
  technologies: string[];
  duration: string;
  featured: boolean;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: string;
  features: string[];
  benefits: string[];
  useCases: Array<{
    title: string;
    description: string;
    industry: string;
  }>;
  pricing: {
    startingPrice: string;
    pricingModel: string;
  };
  relatedCases: string[];
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
  ctaText: string;
  ctaLink: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
  serviceInterest: string[];
}