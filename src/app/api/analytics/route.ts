import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // 验证数据格式
    if (!data.type || !data.data) {
      return NextResponse.json(
        { error: 'Invalid data format' },
        { status: 400 }
      );
    }

    // 在生产环境中，这里应该发送到实际的分析服务
    // 例如 Google Analytics, Mixpanel, 或自定义分析服务
    
    if (process.env.NODE_ENV === 'production') {
      // 发送到 Google Analytics 4
      if (process.env.NEXT_PUBLIC_GA_ID) {
        await sendToGA4(data);
      }
      
      // 发送到自定义分析服务
      if (process.env.ANALYTICS_ENDPOINT) {
        await sendToCustomAnalytics(data);
      }
    }

    // 记录到控制台（开发环境）
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics data:', data);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// 发送到 Google Analytics 4
async function sendToGA4(data: any) {
  const GA_ENDPOINT = `https://www.google-analytics.com/mp/collect?measurement_id=${process.env.NEXT_PUBLIC_GA_ID}&api_secret=${process.env.GA_API_SECRET}`;
  
  const payload = {
    client_id: generateClientId(),
    events: [{
      name: data.type === 'performance' ? 'page_performance' : 'custom_event',
      params: {
        event_category: data.type,
        ...data.data
      }
    }]
  };

  try {
    await fetch(GA_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    console.error('GA4 send error:', error);
  }
}

// 发送到自定义分析服务
async function sendToCustomAnalytics(data: any) {
  try {
    await fetch(process.env.ANALYTICS_ENDPOINT!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ANALYTICS_API_KEY}`
      },
      body: JSON.stringify({
        timestamp: Date.now(),
        type: data.type,
        data: data.data,
        source: 'aisp-website'
      })
    });
  } catch (error) {
    console.error('Custom analytics send error:', error);
  }
}

// 生成客户端ID
function generateClientId(): string {
  return 'client_' + Math.random().toString(36).substr(2, 9);
}