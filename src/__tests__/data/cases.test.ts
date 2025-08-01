import { getFeaturedCases, getCaseBySlug, getAllCases } from '@/data/cases'

describe('Cases Data', () => {
  it('should get featured cases', () => {
    const featuredCases = getFeaturedCases()
    expect(Array.isArray(featuredCases)).toBe(true)
    expect(featuredCases.length).toBeGreaterThan(0)
  })

  it('should have valid case structure', () => {
    const cases = getAllCases()
    cases.forEach(caseStudy => {
      expect(caseStudy).toHaveProperty('id')
      expect(caseStudy).toHaveProperty('title')
      expect(caseStudy).toHaveProperty('slug')
      expect(caseStudy).toHaveProperty('client')
      expect(caseStudy.client).toHaveProperty('name')
      expect(caseStudy.client).toHaveProperty('industry')
    })
  })

  it('should find case by slug', () => {
    const cases = getAllCases()
    if (cases.length > 0) {
      const firstCase = cases[0]
      const foundCase = getCaseBySlug(firstCase.slug)
      expect(foundCase).toEqual(firstCase)
    }
  })

  it('should return undefined for non-existent case slug', () => {
    const foundCase = getCaseBySlug('non-existent-case')
    expect(foundCase).toBeUndefined()
  })

  it('should have unique case IDs', () => {
    const cases = getAllCases()
    const ids = cases.map(caseStudy => caseStudy.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })
})