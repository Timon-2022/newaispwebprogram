import { cn, formatDate, calculateReadingTime, slugify } from '@/lib/utils'

describe('Utils', () => {
  describe('cn function', () => {
    it('merges class names correctly', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2')
    })

    it('handles conditional classes', () => {
      expect(cn('base', true && 'conditional', false && 'hidden')).toBe('base conditional')
    })

    it('handles Tailwind conflicts', () => {
      expect(cn('p-4', 'p-2')).toBe('p-2')
    })

    it('handles undefined and null values', () => {
      expect(cn('base', undefined, null, 'end')).toBe('base end')
    })
  })

  describe('formatDate function', () => {
    it('formats date correctly in Chinese', () => {
      const date = new Date('2024-01-15')
      const formatted = formatDate(date)
      expect(formatted).toMatch(/2024年.*1月.*15日/)
    })

    it('handles different dates', () => {
      const date = new Date('2023-12-25')
      const formatted = formatDate(date)
      expect(formatted).toMatch(/2023年.*12月.*25日/)
    })
  })

  describe('calculateReadingTime function', () => {
    it('calculates reading time for short content', () => {
      const shortContent = '这是一个简短的测试内容。'
      expect(calculateReadingTime(shortContent)).toBe(1)
    })

    it('calculates reading time for longer content', () => {
      const longContent = '这是一个很长的测试内容。'.repeat(100)
      const readingTime = calculateReadingTime(longContent)
      expect(readingTime).toBeGreaterThan(1)
    })

    it('handles empty content', () => {
      expect(calculateReadingTime('')).toBe(1)
    })

    it('calculates based on 200 words per minute', () => {
      const words = new Array(400).fill('测试').join(' ')
      expect(calculateReadingTime(words)).toBe(2)
    })
  })

  describe('slugify function', () => {
    it('converts text to slug format', () => {
      expect(slugify('Hello World')).toBe('hello-world')
    })

    it('handles Chinese characters', () => {
      expect(slugify('测试文章标题')).toBe('测试文章标题')
    })

    it('removes special characters', () => {
      expect(slugify('Hello, World!')).toBe('hello-world')
    })

    it('handles multiple spaces', () => {
      expect(slugify('Hello    World')).toBe('hello-world')
    })

    it('removes leading and trailing dashes', () => {
      expect(slugify('  Hello World  ')).toBe('hello-world')
    })

    it('handles underscores', () => {
      expect(slugify('hello_world_test')).toBe('hello-world-test')
    })
  })
})