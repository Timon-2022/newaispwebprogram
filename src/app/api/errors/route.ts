import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const errorData = await request.json();
    
    // 验证错误数据格式
    if (!errorData.message || !errorData.url) {
      return NextResponse.json(
        { error: 'Invalid error data format' },
        { status: 400 }
      );
    }

    // 过滤掉一些常见的无关错误
    if (shouldIgnoreError(errorData)) {
      return NextResponse.json({ success: true, ignored: true });
    }

    // 在生产环境中处理错误
    if (process.env.NODE_ENV === 'production') {
      // 发送到 Sentry
      if (process.env.SENTRY_DSN) {
        await sendToSentry(errorData);
      }
      
      // 发送到自定义错误追踪服务
      if (process.env.ERROR_TRACKING_ENDPOINT) {
        await sendToCustomErrorTracker(errorData);
      }
      
      // 发送错误通知邮件（严重错误）
      if (isCriticalError(errorData)) {
        await sendErrorNotification(errorData);
      }
    }

    // 记录到控制台（开发环境）
    if (process.env.NODE_ENV === 'development') {
      console.error('Client error:', errorData);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// 判断是否应该忽略错误
function shouldIgnoreError(errorData: any): boolean {
  const ignoredMessages = [
    'Script error',
    'Non-Error promise rejection captured',
    'ResizeObserver loop limit exceeded',
    'Network request failed',
    'Loading chunk',
    'ChunkLoadError'
  ];

  if (!errorData || !errorData.message || typeof errorData.message !== 'string') {
    return true; // 忽略无效的错误数据
  }

  return ignoredMessages.some(msg => 
    errorData.message.toLowerCase().includes(msg.toLowerCase())
  );
}

// 判断是否为严重错误
function isCriticalError(errorData: any): boolean {
  const criticalKeywords = [
    'TypeError',
    'ReferenceError',
    'SyntaxError',
    'payment',
    'checkout',
    'auth',
    'login'
  ];

  if (!errorData || !errorData.message || typeof errorData.message !== 'string') {
    return false;
  }

  return criticalKeywords.some(keyword => 
    errorData.message.toLowerCase().includes(keyword.toLowerCase()) ||
    (errorData.stack && typeof errorData.stack === 'string' && errorData.stack.toLowerCase().includes(keyword.toLowerCase()))
  );
}

// 发送到 Sentry
async function sendToSentry(errorData: any) {
  const SENTRY_ENDPOINT = `https://sentry.io/api/${process.env.SENTRY_PROJECT}/store/`;
  
  const payload = {
    message: errorData.message,
    level: 'error',
    platform: 'javascript',
    timestamp: errorData.timestamp / 1000,
    exception: {
      values: [{
        type: 'Error',
        value: errorData.message,
        stacktrace: errorData.stack ? {
          frames: parseStackTrace(errorData.stack)
        } : undefined
      }]
    },
    request: {
      url: errorData.url,
      headers: {
        'User-Agent': errorData.userAgent
      }
    },
    tags: {
      source: 'client-side'
    }
  };

  try {
    await fetch(SENTRY_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Sentry-Auth': `Sentry sentry_version=7, sentry_key=${process.env.SENTRY_KEY}, sentry_client=aisp-website/1.0.0`
      },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    console.error('Sentry send error:', error);
  }
}

// 发送到自定义错误追踪服务
async function sendToCustomErrorTracker(errorData: any) {
  try {
    await fetch(process.env.ERROR_TRACKING_ENDPOINT!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ERROR_TRACKING_API_KEY}`
      },
      body: JSON.stringify({
        ...errorData,
        source: 'aisp-website',
        environment: process.env.NODE_ENV,
        version: process.env.npm_package_version
      })
    });
  } catch (error) {
    console.error('Custom error tracker send error:', error);
  }
}

// 发送错误通知邮件
async function sendErrorNotification(errorData: any) {
  try {
    await fetch('/api/notifications/error', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        subject: `[AISP] Critical Error: ${errorData.message}`,
        error: errorData,
        timestamp: new Date(errorData.timestamp).toISOString()
      })
    });
  } catch (error) {
    console.error('Error notification send error:', error);
  }
}

// 解析堆栈跟踪
function parseStackTrace(stack: string) {
  return stack.split('\n').map((line, index) => ({
    filename: extractFilename(line),
    function: extractFunction(line),
    lineno: extractLineNumber(line),
    colno: extractColumnNumber(line),
    in_app: !line.includes('node_modules')
  }));
}

function extractFilename(line: string): string {
  const match = line.match(/\((.*?):\d+:\d+\)/);
  return match ? match[1] : 'unknown';
}

function extractFunction(line: string): string {
  const match = line.match(/at\s+(.+?)\s+\(/);
  return match ? match[1] : 'anonymous';
}

function extractLineNumber(line: string): number {
  const match = line.match(/:(\d+):\d+\)/);
  return match ? parseInt(match[1]) : 0;
}

function extractColumnNumber(line: string): number {
  const match = line.match(/:(\d+)\)/);
  return match ? parseInt(match[1]) : 0;
}