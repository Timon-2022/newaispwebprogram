// 性能监控和错误追踪配置

export interface PerformanceMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
}

export interface ErrorReport {
  message: string;
  stack?: string;
  url: string;
  userAgent: string;
  timestamp: number;
  userId?: string;
}

// 性能监控类
export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: Partial<PerformanceMetrics> = {};

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  // 初始化性能监控
  init() {
    if (typeof window === 'undefined') return;

    // 监控 Core Web Vitals
    this.observeWebVitals();
    
    // 监控页面加载性能
    this.observePageLoad();
    
    // 监控资源加载
    this.observeResourceLoad();
  }

  // 监控 Core Web Vitals
  private observeWebVitals() {
    // FCP - First Contentful Paint
    this.observePerformanceEntry('first-contentful-paint', (entry) => {
      this.metrics.fcp = entry.startTime;
      this.reportMetric('fcp', entry.startTime);
    });

    // LCP - Largest Contentful Paint
    this.observePerformanceEntry('largest-contentful-paint', (entry) => {
      this.metrics.lcp = entry.startTime;
      this.reportMetric('lcp', entry.startTime);
    });

    // FID - First Input Delay
    this.observePerformanceEntry('first-input', (entry) => {
      this.metrics.fid = entry.processingStart - entry.startTime;
      this.reportMetric('fid', this.metrics.fid);
    });

    // CLS - Cumulative Layout Shift
    let clsValue = 0;
    this.observePerformanceEntry('layout-shift', (entry) => {
      if (!entry.hadRecentInput) {
        clsValue += entry.value;
        this.metrics.cls = clsValue;
        this.reportMetric('cls', clsValue);
      }
    });
  }

  // 监控页面加载性能
  private observePageLoad() {
    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      if (navigation) {
        this.metrics.ttfb = navigation.responseStart - navigation.fetchStart;
        this.reportMetric('ttfb', this.metrics.ttfb);
        
        // 报告页面加载时间
        const loadTime = navigation.loadEventEnd - navigation.fetchStart;
        this.reportMetric('page_load_time', loadTime);
      }
    });
  }

  // 监控资源加载
  private observeResourceLoad() {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'resource') {
          const resource = entry as PerformanceResourceTiming;
          
          // 监控慢资源
          if (resource.duration > 1000) {
            this.reportSlowResource(resource);
          }
        }
      });
    });

    observer.observe({ entryTypes: ['resource'] });
  }

  // 通用性能条目观察器
  private observePerformanceEntry(entryType: string, callback: (entry: any) => void) {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach(callback);
    });

    try {
      observer.observe({ entryTypes: [entryType] });
    } catch (e) {
      // 某些浏览器可能不支持特定的性能条目类型
      console.warn(`Performance observer for ${entryType} not supported`);
    }
  }

  // 报告性能指标
  private reportMetric(name: string, value: number) {
    if (process.env.NODE_ENV === 'production') {
      // 发送到分析服务
      this.sendToAnalytics('performance', {
        metric: name,
        value: value,
        url: window.location.href,
        timestamp: Date.now()
      });
    }
  }

  // 报告慢资源
  private reportSlowResource(resource: PerformanceResourceTiming) {
    if (process.env.NODE_ENV === 'production') {
      this.sendToAnalytics('slow_resource', {
        name: resource.name,
        duration: resource.duration,
        size: resource.transferSize,
        type: this.getResourceType(resource.name),
        timestamp: Date.now()
      });
    }
  }

  // 获取资源类型
  private getResourceType(url: string): string {
    if (url.match(/\.(js|jsx|ts|tsx)$/)) return 'script';
    if (url.match(/\.(css|scss|sass)$/)) return 'stylesheet';
    if (url.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) return 'image';
    if (url.match(/\.(woff|woff2|ttf|eot)$/)) return 'font';
    return 'other';
  }

  // 发送数据到分析服务
  private sendToAnalytics(type: string, data: any) {
    // 使用 navigator.sendBeacon 确保数据发送
    if (navigator.sendBeacon) {
      const payload = JSON.stringify({ type, data });
      navigator.sendBeacon('/api/analytics', payload);
    } else {
      // 降级到 fetch
      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, data }),
        keepalive: true
      }).catch(() => {
        // 静默失败
      });
    }
  }

  // 获取当前性能指标
  getMetrics(): Partial<PerformanceMetrics> {
    return { ...this.metrics };
  }
}

// 错误监控类
export class ErrorMonitor {
  private static instance: ErrorMonitor;

  static getInstance(): ErrorMonitor {
    if (!ErrorMonitor.instance) {
      ErrorMonitor.instance = new ErrorMonitor();
    }
    return ErrorMonitor.instance;
  }

  // 初始化错误监控
  init() {
    if (typeof window === 'undefined') return;

    // 监控 JavaScript 错误
    window.addEventListener('error', this.handleError.bind(this));
    
    // 监控 Promise 拒绝
    window.addEventListener('unhandledrejection', this.handlePromiseRejection.bind(this));
    
    // 监控资源加载错误
    window.addEventListener('error', this.handleResourceError.bind(this), true);
  }

  // 处理 JavaScript 错误
  private handleError(event: ErrorEvent) {
    const errorReport: ErrorReport = {
      message: event.message,
      stack: event.error?.stack,
      url: event.filename || window.location.href,
      userAgent: navigator.userAgent,
      timestamp: Date.now()
    };

    this.reportError(errorReport);
  }

  // 处理 Promise 拒绝
  private handlePromiseRejection(event: PromiseRejectionEvent) {
    const errorReport: ErrorReport = {
      message: `Unhandled Promise Rejection: ${event.reason}`,
      stack: event.reason?.stack,
      url: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: Date.now()
    };

    this.reportError(errorReport);
  }

  // 处理资源加载错误
  private handleResourceError(event: Event) {
    const target = event.target;
    
    if (target && target instanceof HTMLElement) {
      const errorReport: ErrorReport = {
        message: `Resource load error: ${target.tagName}`,
        url: (target as HTMLImageElement).src || 
             (target as HTMLLinkElement).href || 
             (target as HTMLScriptElement).src ||
             window.location.href,
        userAgent: navigator.userAgent,
        timestamp: Date.now()
      };

      this.reportError(errorReport);
    }
  }

  // 报告错误
  private reportError(error: ErrorReport) {
    if (process.env.NODE_ENV === 'production') {
      // 发送到错误追踪服务
      fetch('/api/errors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(error),
        keepalive: true
      }).catch(() => {
        // 静默失败
      });
    } else {
      console.error('Error reported:', error);
    }
  }

  // 手动报告错误
  reportCustomError(message: string, extra?: any) {
    const errorReport: ErrorReport = {
      message,
      url: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: Date.now(),
      ...extra
    };

    this.reportError(errorReport);
  }
}

// 初始化监控
export function initMonitoring() {
  if (typeof window !== 'undefined') {
    const performanceMonitor = PerformanceMonitor.getInstance();
    const errorMonitor = ErrorMonitor.getInstance();
    
    performanceMonitor.init();
    errorMonitor.init();
  }
}

// 导出单例实例
export const performanceMonitor = PerformanceMonitor.getInstance();
export const errorMonitor = ErrorMonitor.getInstance();