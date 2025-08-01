'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, RefreshCw, Home, Mail } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 记录错误到监控服务
    console.error('Global error:', error);
    
    // 在生产环境中发送错误报告
    if (process.env.NODE_ENV === 'production') {
      // analytics.track('global_error', {
      //   message: error.message,
      //   stack: error.stack,
      //   digest: error.digest,
      //   timestamp: new Date().toISOString(),
      //   userAgent: navigator.userAgent,
      //   url: window.location.href,
      // });
    }
  }, [error]);

  return (
    <html lang="zh-CN">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
          <Card className="max-w-lg w-full">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-10 h-10 text-red-600" />
              </div>
              <CardTitle className="text-2xl text-gray-900">
                网站遇到了问题
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <p className="text-gray-600 leading-relaxed">
                抱歉，网站遇到了一个意外错误。我们已经记录了这个问题，
                技术团队会尽快修复。请尝试刷新页面或稍后再试。
              </p>

              {process.env.NODE_ENV === 'development' && (
                <details className="text-left bg-gray-100 p-4 rounded-lg text-sm">
                  <summary className="cursor-pointer font-medium mb-2">
                    错误详情 (开发模式)
                  </summary>
                  <pre className="whitespace-pre-wrap text-xs overflow-auto">
                    {error.message}
                    {error.digest && `\nDigest: ${error.digest}`}
                    {error.stack && `\n\n${error.stack}`}
                  </pre>
                </details>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button 
                  onClick={reset}
                  className="w-full"
                  variant="outline"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  重新加载
                </Button>
                <Button 
                  onClick={() => window.location.href = '/'}
                  className="w-full"
                >
                  <Home className="w-4 h-4 mr-2" />
                  返回首页
                </Button>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-3">
                  如果问题持续存在，请联系我们：
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center text-sm">
                  <a 
                    href="tel:400-123-4567"
                    className="flex items-center justify-center text-primary-600 hover:text-primary-700"
                  >
                    电话：400-123-4567
                  </a>
                  <span className="hidden sm:inline text-gray-300">|</span>
                  <a 
                    href="mailto:support@aisp.com"
                    className="flex items-center justify-center text-primary-600 hover:text-primary-700"
                  >
                    <Mail className="w-4 h-4 mr-1" />
                    support@aisp.com
                  </a>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800 text-sm">
                  <strong>错误ID:</strong> {error.digest || 'N/A'}
                  <br />
                  <span className="text-xs text-blue-600">
                    联系支持时请提供此ID以便快速定位问题
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </body>
    </html>
  );
}