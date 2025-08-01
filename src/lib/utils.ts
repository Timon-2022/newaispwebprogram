import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function calculateReadingTime(content: string): number {
  if (!content.trim()) return 1;
  
  const wordsPerMinute = 200;
  // For Chinese text, count characters instead of words
  const isChinese = /[\u4e00-\u9fff]/.test(content);
  
  if (isChinese) {
    // Chinese characters are counted differently
    const characters = content.replace(/\s/g, '').length;
    return Math.max(1, Math.ceil(characters / wordsPerMinute));
  } else {
    const words = content.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
  }
}

export function slugify(text: string): string {
  // Handle Chinese characters differently
  const isChinese = /[\u4e00-\u9fff]/.test(text);
  
  if (isChinese) {
    // For Chinese text, keep the characters but clean up spaces
    return text
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^\u4e00-\u9fff\w-]/g, '')
      .replace(/^-+|-+$/g, '');
  } else {
    // For English text, use standard slugification
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}