import { services, getServiceBySlug } from '@/data/services'

describe('Services Data', () => {
  it('should export services array', () => {
    expect(services).toBeDefined()
    expect(Array.isArray(services)).toBe(true)
    expect(services.length).toBeGreaterThan(0)
  })

  it('should have valid service structure', () => {
    services.forEach(service => {
      expect(service).toHaveProperty('id')
      expect(service).toHaveProperty('name')
      expect(service).toHaveProperty('slug')
      expect(service).toHaveProperty('description')
      expect(service).toHaveProperty('icon')
      expect(service).toHaveProperty('features')
      expect(Array.isArray(service.features)).toBe(true)
    })
  })

  it('should have unique service IDs', () => {
    const ids = services.map(service => service.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('should have unique service slugs', () => {
    const slugs = services.map(service => service.slug)
    const uniqueSlugs = new Set(slugs)
    expect(uniqueSlugs.size).toBe(slugs.length)
  })

  it('should find service by slug', () => {
    const firstService = services[0]
    const foundService = getServiceBySlug(firstService.slug)
    expect(foundService).toEqual(firstService)
  })

  it('should return undefined for non-existent slug', () => {
    const foundService = getServiceBySlug('non-existent-slug')
    expect(foundService).toBeUndefined()
  })
})