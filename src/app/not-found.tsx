"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/layout/container';
import { Search, Home, ArrowLeft, HelpCircle } from 'lucide-react';

export default function NotFound() {
  const popularPages = [
    { name: '首页', href: '/', description: '了解AISP的AI搜索优化服务' },
    { name: '服务', href: '/services', description: '查看我们的专业SEO服务' },
    { name: '案例', href: '/cases', description: '浏览成功案例和客户故事' },
    { name: '新闻', href: '/news', description: '获取最新的行业资讯' },
    { name: '价格', href: '/pricing', description: '了解服务价格和方案' },
    { name: '联系', href: '/contact', description: '联系我们的专家团队' },
  ];

  const searchSuggestions = [
    'AI搜索优化',
    'SEO服务',
    '搜索引擎优化',
    '网站优化',
    'SEO案例',
    'SEO价格',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-16">
      <Container>
        <div className="py-16 text-center">
          {/* 404 Hero */}
          <div className="mb-12">
            <div className="text-8xl font-bold text-primary-600 mb-4">404</div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              页面未找到
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              抱歉，您访问的页面不存在或已被移动。让我们帮您找到正确的内容。
            </p>
          </div>

          {/* 搜索建议 */}
          <Card className="max-w-4xl mx-auto mb-12">
            <CardHeader>
              <CardTitle className="flex items-center justify-center">
                <Search className="w-5 h-5 mr-2" />
                搜索建议
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {searchSuggestions.map((suggestion) => (
                  <Link
                    key={suggestion}
                    href={`/search?q=${encodeURIComponent(suggestion)}`}
                    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm hover:bg-primary-200 transition-colors"
                  >
                    {suggestion}
                  </Link>
                ))}
              </div>
              <div className="relative max-w-md mx-auto">
                <input
                  type="text"
                  placeholder="搜索您需要的内容..."
                  className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          {/* 热门页面 */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              您可能在寻找这些页面
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularPages.map((page) => (
                <Card key={page.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-2">{page.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{page.description}</p>
                    <Link href={page.href}>
                      <Button variant="outline" size="sm" className="w-full">
                        访问页面
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button onClick={() => window.history.back()} variant="outline" size="lg">
              <ArrowLeft className="w-5 h-5 mr-2" />
              返回上一页
            </Button>
            <Link href="/">
              <Button size="lg">
                <Home className="w-5 h-5 mr-2" />
                返回首页
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                <HelpCircle className="w-5 h-5 mr-2" />
                联系支持
              </Button>
            </Link>
          </div>

          {/* 帮助信息 */}
          <Card className="max-w-2xl mx-auto bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <h3 className="font-semibold text-blue-900 mb-3">需要帮助？</h3>
              <p className="text-blue-800 text-sm mb-4">
                如果您认为这是一个错误，或者需要特定的帮助，请联系我们的支持团队。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 text-sm">
                <div className="flex items-center text-blue-700">
                  <span className="font-medium">电话：</span>
                  <a href="tel:400-123-4567" className="ml-1 hover:underline">
                    400-123-4567
                  </a>
                </div>
                <div className="flex items-center text-blue-700">
                  <span className="font-medium">邮箱：</span>
                  <a href="mailto:support@aisp.com" className="ml-1 hover:underline">
                    support@aisp.com
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </div>
  );
}