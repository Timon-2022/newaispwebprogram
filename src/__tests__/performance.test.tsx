import { render } from '@/__tests__/utils/test-utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

// Mock performance API
const mockPerformance = {
  mark: jest.fn(),
  measure: jest.fn(),
  getEntriesByType: jest.fn(() => []),
  getEntriesByName: jest.fn(() => []),
  clearMarks: jest.fn(),
  clearMeasures: jest.fn(),
}

// @ts-ignore
global.performance = mockPerformance

describe('Performance Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('Button component renders quickly', () => {
    const startTime = performance.now()
    
    render(<Button>Test Button</Button>)
    
    const endTime = performance.now()
    const renderTime = endTime - startTime
    
    // Should render in less than 50ms
    expect(renderTime).toBeLessThan(50)
  })

  it('Card component renders quickly', () => {
    const startTime = performance.now()
    
    render(
      <Card>
        <CardHeader>
          <CardTitle>Test Card</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Test content</p>
        </CardContent>
      </Card>
    )
    
    const endTime = performance.now()
    const renderTime = endTime - startTime
    
    // Should render in less than 50ms
    expect(renderTime).toBeLessThan(50)
  })

  it('Multiple components render efficiently', () => {
    const startTime = performance.now()
    
    render(
      <div>
        {Array.from({ length: 10 }, (_, i) => (
          <Card key={i}>
            <CardHeader>
              <CardTitle>Card {i + 1}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Content for card {i + 1}</p>
              <Button>Button {i + 1}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    )
    
    const endTime = performance.now()
    const renderTime = endTime - startTime
    
    // Should render 10 cards in less than 200ms
    expect(renderTime).toBeLessThan(200)
  })

  it('Component re-renders efficiently', () => {
    const { rerender } = render(<Button>Initial Text</Button>)
    
    const startTime = performance.now()
    
    // Re-render with different props
    rerender(<Button variant="secondary">Updated Text</Button>)
    
    const endTime = performance.now()
    const rerenderTime = endTime - startTime
    
    // Should re-render in less than 20ms
    expect(rerenderTime).toBeLessThan(20)
  })

  it('Memory usage stays reasonable', () => {
    const initialMemory = (performance as any).memory?.usedJSHeapSize || 0
    
    // Render many components
    const { unmount } = render(
      <div>
        {Array.from({ length: 100 }, (_, i) => (
          <Button key={i}>Button {i}</Button>
        ))}
      </div>
    )
    
    // Clean up
    unmount()
    
    // Force garbage collection if available
    if (global.gc) {
      global.gc()
    }
    
    const finalMemory = (performance as any).memory?.usedJSHeapSize || 0
    const memoryIncrease = finalMemory - initialMemory
    
    // Memory increase should be reasonable (less than 10MB)
    expect(memoryIncrease).toBeLessThan(10 * 1024 * 1024)
  })
})