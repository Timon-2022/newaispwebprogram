import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const healthCheck = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV,
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      checks: {
        database: await checkDatabase(),
        external_apis: await checkExternalAPIs(),
        file_system: await checkFileSystem(),
      }
    };

    // 如果任何检查失败，返回不健康状态
    const allChecksHealthy = Object.values(healthCheck.checks).every(check => check.status === 'healthy');
    
    if (!allChecksHealthy) {
      healthCheck.status = 'unhealthy';
      return NextResponse.json(healthCheck, { status: 503 });
    }

    return NextResponse.json(healthCheck);
  } catch (error) {
    return NextResponse.json(
      {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 503 }
    );
  }
}

// 检查数据库连接
async function checkDatabase() {
  try {
    // 如果使用数据库，在这里添加连接检查
    // 例如：await db.raw('SELECT 1');
    
    return {
      status: 'healthy',
      response_time: 0,
      message: 'No database configured'
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      error: error instanceof Error ? error.message : 'Database check failed'
    };
  }
}

// 检查外部API
async function checkExternalAPIs() {
  const checks = [];
  
  // 检查 Google Analytics
  if (process.env.NEXT_PUBLIC_GA_ID) {
    checks.push(checkGoogleAnalytics());
  }
  
  // 检查其他外部服务
  // checks.push(checkOtherService());
  
  try {
    const results = await Promise.allSettled(checks);
    const allHealthy = results.every(result => 
      result.status === 'fulfilled' && result.value.status === 'healthy'
    );
    
    return {
      status: allHealthy ? 'healthy' : 'degraded',
      checks: results.map(result => 
        result.status === 'fulfilled' ? result.value : { status: 'unhealthy', error: 'Check failed' }
      )
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      error: 'External API checks failed'
    };
  }
}

// 检查文件系统
async function checkFileSystem() {
  try {
    // 检查关键文件是否存在
    const fs = require('fs').promises;
    await fs.access('./package.json');
    
    return {
      status: 'healthy',
      message: 'File system accessible'
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      error: 'File system check failed'
    };
  }
}

// 检查 Google Analytics
async function checkGoogleAnalytics() {
  try {
    // 简单的连通性检查
    const response = await fetch('https://www.google-analytics.com/analytics.js', {
      method: 'HEAD',
      signal: AbortSignal.timeout(5000)
    });
    
    return {
      status: response.ok ? 'healthy' : 'unhealthy',
      response_time: Date.now(),
      service: 'Google Analytics'
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      error: 'Google Analytics unreachable',
      service: 'Google Analytics'
    };
  }
}