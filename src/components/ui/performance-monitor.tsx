"use client";

import { useEffect } from 'react';

interface PerformanceMetrics {
  FCP?: number; // First Contentful Paint
  LCP?: number; // Largest Contentful Paint
  FID?: number; // First Input Delay
  CLS?: number; // Cumulative Layout Shift
  TTFB?: number; // Time to First Byte
}

export function PerformanceMonitor() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const metrics: PerformanceMetrics = {};

    // 监控 Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        switch (entry.entryType) {
          case 'paint':
            if (entry.name === 'first-contentful-paint') {
              metrics.FCP = entry.startTime;
            }
            break;
          case 'largest-contentful-paint':
            metrics.LCP = entry.startTime;
            break;
          case 'first-input':
            metrics.FID = (entry as PerformanceEventTiming).processingStart - entry.startTime;
            break;
          case 'layout-shift':
            const layoutEntry = entry as PerformanceEntry & { hadRecentInput: boolean; value: number };
            if (!layoutEntry.hadRecentInput) {
              metrics.CLS = (metrics.CLS || 0) + layoutEntry.value;
            }
            break;
          case 'navigation':
            const navEntry = entry as PerformanceNavigationTiming;
            metrics.TTFB = navEntry.responseStart - navEntry.requestStart;
            break;
        }
      }
    });

    // 观察不同类型的性能指标
    try {
      observer.observe({ entryTypes: ['paint', 'largest-contentful-paint', 'first-input', 'layout-shift', 'navigation'] });
    } catch (e) {
      // 某些浏览器可能不支持所有指标
      console.warn('Performance monitoring not fully supported:', e);
    }

    // 页面卸载时发送数据
    const sendMetrics = () => {
      if (process.env.NODE_ENV === 'development') {
        console.log('Performance Metrics:', metrics);
      }
      
      // 在生产环境中，这里可以发送到分析服务
      // analytics.track('performance', metrics);
    };

    window.addEventListener('beforeunload', sendMetrics);

    return () => {
      observer.disconnect();
      window.removeEventListener('beforeunload', sendMetrics);
    };
  }, []);

  return null; // 这是一个无UI的监控组件
}

// Web Vitals 评分函数
export function getWebVitalsScore(metrics: PerformanceMetrics) {
  const scores = {
    FCP: metrics.FCP ? (metrics.FCP <= 1800 ? 'good' : metrics.FCP <= 3000 ? 'needs-improvement' : 'poor') : 'unknown',
    LCP: metrics.LCP ? (metrics.LCP <= 2500 ? 'good' : metrics.LCP <= 4000 ? 'needs-improvement' : 'poor') : 'unknown',
    FID: metrics.FID ? (metrics.FID <= 100 ? 'good' : metrics.FID <= 300 ? 'needs-improvement' : 'poor') : 'unknown',
    CLS: metrics.CLS ? (metrics.CLS <= 0.1 ? 'good' : metrics.CLS <= 0.25 ? 'needs-improvement' : 'poor') : 'unknown',
    TTFB: metrics.TTFB ? (metrics.TTFB <= 800 ? 'good' : metrics.TTFB <= 1800 ? 'needs-improvement' : 'poor') : 'unknown',
  };

  return scores;
}