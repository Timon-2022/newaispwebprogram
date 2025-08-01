"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NewsArticle } from "@/lib/types";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface ArticleCardProps {
  article: NewsArticle;
  featured?: boolean;
  layout?: 'vertical' | 'horizontal';
}

export function ArticleCard({ 
  article, 
  featured = false, 
  layout = 'vertical' 
}: ArticleCardProps) {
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className={`
        h-full transition-all duration-300 hover:shadow-xl overflow-hidden
        ${featured ? 'ring-2 ring-primary-500 shadow-lg' : ''}
        ${layout === 'horizontal' ? 'flex' : ''}
      `}>
        {/* Featured Image */}
        <div className={`
          relative overflow-hidden bg-gray-200
          ${layout === 'horizontal' ? 'w-1/3 flex-shrink-0' : 'h-48'}
        `}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <Badge className={categoryColors[article.category]}>
              {categoryLabels[article.category]}
            </Badge>
          </div>

          {/* Reading Time */}
          <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center space-x-1 bg-black/50 text-white px-2 py-1 rounded-full text-xs">
              <Clock className="w-3 h-3" />
              <span>{article.readingTime}分钟</span>
            </div>
          </div>

          {/* Placeholder for featured image */}
          <div className="w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
            <span className="text-gray-500 text-sm">文章配图</span>
          </div>
        </div>

        <div className={layout === 'horizontal' ? 'flex-1' : ''}>
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(article.publishedAt)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <User className="w-4 h-4" />
                <span>{article.author.name}</span>
              </div>
            </div>

            <h3 className={`
              font-bold leading-tight hover:text-primary-600 transition-colors
              ${featured ? 'text-xl' : 'text-lg'}
              ${layout === 'horizontal' ? 'text-base' : ''}
            `}>
              <Link href={`/news/${article.slug}`}>
                {article.title}
              </Link>
            </h3>
          </CardHeader>

          <CardContent className="pt-0">
            <p className={`
              text-gray-600 leading-relaxed mb-4
              ${layout === 'horizontal' ? 'text-sm' : ''}
            `}>
              {article.excerpt}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
              {article.tags.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                  +{article.tags.length - 3}
                </span>
              )}
            </div>

            {/* Author Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-primary-600" />
                </div>
                <div>
                  <div className="text-sm font-medium">{article.author.name}</div>
                  <div className="text-xs text-gray-500">
                    {article.author.bio.slice(0, 30)}...
                  </div>
                </div>
              </div>

              <Link 
                href={`/news/${article.slug}`}
                className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 text-sm font-medium group"
              >
                <span>阅读更多</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  );
}