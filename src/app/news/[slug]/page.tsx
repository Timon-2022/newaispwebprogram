import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getArticleBySlug, articles, getFeaturedArticles } from "@/data/news";
import { ArticleCard } from "@/components/sections/article-card";
import { 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  BookOpen,
  ArrowLeft,
  Tag
} from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  
  if (!article) {
    return {
      title: "文章未找到 - AISP",
    };
  }

  return {
    title: article.seo.metaTitle,
    description: article.seo.metaDescription,
    keywords: article.seo.keywords,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const categoryColors = {
    news: 'bg-blue-100 text-blue-800',
    tech: 'bg-green-100 text-green-800',
    insights: 'bg-purple-100 text-purple-800'
  };

  const categoryLabels = {
    news: '公司新闻',
    tech: '技术文章',
    insights: '行业洞察'
  };

  const relatedArticles = articles
    .filter(a => a.id !== article.id && (
      a.category === article.category || 
      a.tags.some(tag => article.tags.includes(tag))
    ))
    .slice(0, 3);

  return (
    <div className="pt-16">
      {/* Article Header */}
      <section className="section-padding bg-gradient-to-r from-gray-50 to-blue-50">
        <Container>
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link 
              href="/news"
              className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>返回新闻列表</span>
            </Link>

            {/* Category and Reading Time */}
            <div className="flex items-center space-x-4 mb-6">
              <Badge className={categoryColors[article.category]}>
                {categoryLabels[article.category]}
              </Badge>
              <div className="flex items-center space-x-1 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{article.readingTime}分钟阅读</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              {article.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>发布于 {formatDate(article.publishedAt)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>作者：{article.author.name}</span>
              </div>
              <button className="flex items-center space-x-2 text-primary-600 hover:text-primary-700">
                <Share2 className="w-5 h-5" />
                <span>分享文章</span>
              </button>
            </div>

            {/* Tags */}
            <div className="flex items-center space-x-2 mb-8">
              <Tag className="w-4 h-4 text-gray-500" />
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Article Content */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <article className="prose prose-lg max-w-none">
                {/* Featured Image Placeholder */}
                <div className="w-full h-64 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-xl flex items-center justify-center mb-8">
                  <span className="text-gray-500">文章配图</span>
                </div>

                {/* Article Content */}
                <div 
                  className="prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed prose-li:text-gray-700"
                  dangerouslySetInnerHTML={{ 
                    __html: article.content.replace(/\n/g, '<br />') 
                  }} 
                />
              </article>

              {/* Author Bio */}
              <div className="mt-12 p-6 bg-gray-50 rounded-xl">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-8 h-8 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">关于作者</h3>
                    <h4 className="text-lg font-medium text-primary-600 mb-2">
                      {article.author.name}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {article.author.bio}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Table of Contents */}
              <div className="sticky top-24 space-y-8">
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center space-x-2 mb-4">
                    <BookOpen className="w-5 h-5 text-primary-600" />
                    <h3 className="font-semibold">文章目录</h3>
                  </div>
                  <nav className="space-y-2">
                    <a href="#" className="block text-sm text-gray-600 hover:text-primary-600 py-1">
                      文章概述
                    </a>
                    <a href="#" className="block text-sm text-gray-600 hover:text-primary-600 py-1">
                      主要内容
                    </a>
                    <a href="#" className="block text-sm text-gray-600 hover:text-primary-600 py-1">
                      实用建议
                    </a>
                    <a href="#" className="block text-sm text-gray-600 hover:text-primary-600 py-1">
                      总结
                    </a>
                  </nav>
                </div>

                {/* Newsletter Signup */}
                <div className="bg-primary-50 rounded-xl p-6">
                  <h3 className="font-semibold mb-3">订阅我们的资讯</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    获取最新的AI搜索优化技术动态
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="邮箱地址"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <Button size="sm" className="w-full">
                      立即订阅
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="section-padding bg-gray-50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                相关文章
              </h2>
              <p className="text-xl text-gray-600">
                您可能还感兴趣的其他文章
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedArticles.map((relatedArticle) => (
                <ArticleCard
                  key={relatedArticle.id}
                  article={relatedArticle}
                  featured={false}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              需要专业的SEO服务？
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              如果您对文章中提到的SEO策略感兴趣，我们的专家团队可以为您提供
              个性化的解决方案和专业指导。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                免费咨询
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                查看服务
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}