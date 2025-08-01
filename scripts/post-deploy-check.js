#!/usr/bin/env node

const https = require('https');
const http = require('http');

// 部署后验证脚本
class PostDeployChecker {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
    this.errors = [];
    this.warnings = [];
  }

  async runAllChecks() {
    console.log('🔍 开始部署后验证检查...\n');

    await this.checkHealthEndpoint();
    await this.checkMainPages();
    await this.checkSEOElements();
    await this.checkPerformance();
    await this.checkSecurity();
    await this.checkAccessibility();

    this.printResults();
    
    if (this.errors.length > 0) {
      process.exit(1);
    }
  }

  // 检查健康端点
  async checkHealthEndpoint() {
    console.log('🏥 检查健康端点...');
    
    try {
      const response = await this.fetch('/api/health');
      const data = await response.json();
      
      if (response.status === 200 && data.status === 'healthy') {
        console.log('✅ 健康检查通过');
      } else {
        this.errors.push('健康检查失败');
        console.log('❌ 健康检查失败');
      }
    } catch (error) {
      this.errors.push(`健康检查错误: ${error.message}`);
      console.log('❌ 健康检查错误');
    }
  }

  // 检查主要页面
  async checkMainPages() {
    console.log('\n📄 检查主要页面...');
    
    const pages = ['/', '/services', '/cases', '/news', '/pricing', '/contact'];
    
    for (const page of pages) {
      try {
        const response = await this.fetch(page);
        
        if (response.status === 200) {
          console.log(`✅ ${page} - 状态码 200`);
        } else {
          this.errors.push(`${page} 返回状态码 ${response.status}`);
          console.log(`❌ ${page} - 状态码 ${response.status}`);
        }
      } catch (error) {
        this.errors.push(`${page} 请求失败: ${error.message}`);
        console.log(`❌ ${page} - 请求失败`);
      }
    }
  }

  // 检查SEO元素
  async checkSEOElements() {
    console.log('\n🔍 检查SEO元素...');
    
    try {
      const response = await this.fetch('/');
      const html = await response.text();
      
      // 检查标题
      if (html.includes('<title>') && !html.includes('<title></title>')) {
        console.log('✅ 页面标题存在');
      } else {
        this.warnings.push('页面标题缺失或为空');
        console.log('⚠️  页面标题缺失或为空');
      }
      
      // 检查meta描述
      if (html.includes('name="description"')) {
        console.log('✅ Meta描述存在');
      } else {
        this.warnings.push('Meta描述缺失');
        console.log('⚠️  Meta描述缺失');
      }
      
      // 检查robots.txt
      const robotsResponse = await this.fetch('/robots.txt');
      if (robotsResponse.status === 200) {
        console.log('✅ robots.txt 可访问');
      } else {
        this.warnings.push('robots.txt 不可访问');
        console.log('⚠️  robots.txt 不可访问');
      }
      
      // 检查sitemap.xml
      const sitemapResponse = await this.fetch('/sitemap.xml');
      if (sitemapResponse.status === 200) {
        console.log('✅ sitemap.xml 可访问');
      } else {
        this.warnings.push('sitemap.xml 不可访问');
        console.log('⚠️  sitemap.xml 不可访问');
      }
      
    } catch (error) {
      this.warnings.push(`SEO检查错误: ${error.message}`);
      console.log('⚠️  SEO检查错误');
    }
  }

  // 检查性能
  async checkPerformance() {
    console.log('\n⚡ 检查性能...');
    
    try {
      const startTime = Date.now();
      const response = await this.fetch('/');
      const endTime = Date.now();
      
      const responseTime = endTime - startTime;
      
      if (responseTime < 2000) {
        console.log(`✅ 响应时间: ${responseTime}ms`);
      } else if (responseTime < 5000) {
        this.warnings.push(`响应时间较慢: ${responseTime}ms`);
        console.log(`⚠️  响应时间较慢: ${responseTime}ms`);
      } else {
        this.errors.push(`响应时间过慢: ${responseTime}ms`);
        console.log(`❌ 响应时间过慢: ${responseTime}ms`);
      }
      
      // 检查压缩
      const contentEncoding = response.headers.get('content-encoding');
      if (contentEncoding && (contentEncoding.includes('gzip') || contentEncoding.includes('br'))) {
        console.log('✅ 内容压缩已启用');
      } else {
        this.warnings.push('内容压缩未启用');
        console.log('⚠️  内容压缩未启用');
      }
      
    } catch (error) {
      this.warnings.push(`性能检查错误: ${error.message}`);
      console.log('⚠️  性能检查错误');
    }
  }

  // 检查安全性
  async checkSecurity() {
    console.log('\n🔒 检查安全头部...');
    
    try {
      const response = await this.fetch('/');
      const headers = response.headers;
      
      // 检查安全头部
      const securityHeaders = [
        'x-frame-options',
        'x-content-type-options',
        'x-xss-protection',
        'referrer-policy'
      ];
      
      securityHeaders.forEach(header => {
        if (headers.get(header)) {
          console.log(`✅ ${header} 头部存在`);
        } else {
          this.warnings.push(`${header} 头部缺失`);
          console.log(`⚠️  ${header} 头部缺失`);
        }
      });
      
      // 检查HTTPS
      if (this.baseUrl.startsWith('https://')) {
        console.log('✅ 使用HTTPS');
      } else {
        this.errors.push('未使用HTTPS');
        console.log('❌ 未使用HTTPS');
      }
      
    } catch (error) {
      this.warnings.push(`安全检查错误: ${error.message}`);
      console.log('⚠️  安全检查错误');
    }
  }

  // 检查可访问性
  async checkAccessibility() {
    console.log('\n♿ 检查可访问性...');
    
    try {
      const response = await this.fetch('/');
      const html = await response.text();
      
      // 检查图片alt属性
      const imgTags = html.match(/<img[^>]*>/g) || [];
      const imgsWithoutAlt = imgTags.filter(img => !img.includes('alt='));
      
      if (imgsWithoutAlt.length === 0) {
        console.log('✅ 所有图片都有alt属性');
      } else {
        this.warnings.push(`${imgsWithoutAlt.length} 个图片缺少alt属性`);
        console.log(`⚠️  ${imgsWithoutAlt.length} 个图片缺少alt属性`);
      }
      
      // 检查语言属性
      if (html.includes('lang=')) {
        console.log('✅ HTML语言属性存在');
      } else {
        this.warnings.push('HTML语言属性缺失');
        console.log('⚠️  HTML语言属性缺失');
      }
      
    } catch (error) {
      this.warnings.push(`可访问性检查错误: ${error.message}`);
      console.log('⚠️  可访问性检查错误');
    }
  }

  // HTTP请求封装
  async fetch(path) {
    const url = this.baseUrl + path;
    
    return new Promise((resolve, reject) => {
      const client = url.startsWith('https://') ? https : http;
      
      const req = client.get(url, (res) => {
        let data = '';
        
        res.on('data', (chunk) => {
          data += chunk;
        });
        
        res.on('end', () => {
          resolve({
            status: res.statusCode,
            headers: {
              get: (name) => res.headers[name.toLowerCase()]
            },
            text: () => Promise.resolve(data),
            json: () => Promise.resolve(JSON.parse(data))
          });
        });
      });
      
      req.on('error', reject);
      req.setTimeout(10000, () => {
        req.destroy();
        reject(new Error('Request timeout'));
      });
    });
  }

  // 打印结果
  printResults() {
    console.log('\n📊 验证结果:');
    console.log(`✅ 成功: ${this.getTotalChecks() - this.errors.length - this.warnings.length}`);
    console.log(`⚠️  警告: ${this.warnings.length}`);
    console.log(`❌ 错误: ${this.errors.length}`);
    
    if (this.warnings.length > 0) {
      console.log('\n⚠️  警告详情:');
      this.warnings.forEach(warning => console.log(`  - ${warning}`));
    }
    
    if (this.errors.length > 0) {
      console.log('\n❌ 错误详情:');
      this.errors.forEach(error => console.log(`  - ${error}`));
    }
    
    console.log('\n' + '='.repeat(50));
    
    if (this.errors.length === 0) {
      console.log('🎉 部署验证通过！');
    } else {
      console.log('💥 部署验证失败！');
    }
  }

  getTotalChecks() {
    return 20; // 估计的总检查数量
  }
}

// 主函数
async function main() {
  const baseUrl = process.argv[2] || 'http://localhost:3000';
  
  console.log(`🚀 验证部署: ${baseUrl}`);
  console.log('='.repeat(50));
  
  const checker = new PostDeployChecker(baseUrl);
  await checker.runAllChecks();
}

// 运行脚本
if (require.main === module) {
  main().catch(error => {
    console.error('验证脚本错误:', error);
    process.exit(1);
  });
}

module.exports = PostDeployChecker;