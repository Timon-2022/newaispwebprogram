"use client";

import React, { useState } from "react";
import { Container } from "@/components/layout/container";
import { ArticleCard } from "@/components/sections/article-card";
import { Button } from "@/components/ui/button";
import { articles, getArticlesByCategory, getAllTags } from "@/data/news";
import { Search, Filter, Newspaper, Code, TrendingUp, Tag } from "lucide-react";

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const categories = [
    { value: "all", label: "全部", icon: Newspaper },
    { value: "news", label: "公司新闻", icon: Newspaper },
    { value: "tech", label: "技术文章", icon: Code },
    { value: "insights", label: "行业洞察", icon: TrendingUp }
  ];

  const allTags = getAllTags();
  const featuredArticles = articles.slice(0, 2);

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    const matchesTag = selectedTag === "all" || article.tags.includes(selectedTag);
    const matchesSearch = searchTerm === "" || 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesTag && matchesSearch;
  });

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-gray-50 to-blue-50">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              新闻专栏
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              获取最新的AI搜索优化技术动态、行业洞察和公司新闻，
              与我们一起探索搜索引擎优化的前沿趋势。
            </p>
          </div>
        </Container>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="section-padding bg-white">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                精选文章
              </h2>
              <p className="text-xl text-gray-600">
                我们最新和最受欢迎的文章内容
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  featured={true}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* All Articles */}
      <section className="section-padding bg-gray-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              全部文章
            </h2>
            <p className="text-xl text-gray-600">
              浏览我们的完整文章库
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl p-6 shadow-sm mb-12">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索文章标题、内容或标签..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <Filter className="w-5 h-5 text-gray-500" />
                <span className="font-medium text-gray-700">分类筛选</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.value}
                      onClick={() => setSelectedCategory(category.value)}
                      className={`
                        flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors
                        ${selectedCategory === category.value
                          ? 'bg-primary-600 text-white border-primary-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }
                      `}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{category.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tag Filter */}
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Tag className="w-5 h-5 text-gray-500" />
                <span className="font-medium text-gray-700">标签筛选</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedTag("all")}
                  className={`
                    px-3 py-1 rounded-full text-sm transition-colors
                    ${selectedTag === "all"
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  全部标签
                </button>
                {allTags.slice(0, 10).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`
                      px-3 py-1 rounded-full text-sm transition-colors
                      ${selectedTag === tag
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }
                    `}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                featured={false}
              />
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">未找到匹配的文章</h3>
              <p className="text-gray-600 mb-6">
                请尝试调整搜索条件或选择不同的分类和标签
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setSelectedTag("all");
                }}
                variant="outline"
              >
                重置筛选
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* Newsletter Subscription */}
      <section className="section-padding bg-primary-600 text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              订阅我们的资讯
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              第一时间获取最新的AI搜索优化技术动态和行业洞察，
              让您在数字营销领域保持领先优势。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="输入您的邮箱地址"
                className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-300"
              />
              <Button size="lg" variant="secondary">
                立即订阅
              </Button>
            </div>
            <p className="text-sm text-primary-200 mt-4">
              我们承诺不会发送垃圾邮件，您可以随时取消订阅
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}