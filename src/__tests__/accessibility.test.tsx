import { render } from '@/__tests__/utils/test-utils'
import { axe, toHaveNoViolations } from 'jest-axe'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

// Extend Jest matchers
expect.extend(toHaveNoViolations)

describe('Accessibility Tests', () => {
  it('Button component should not have accessibility violations', async () => {
    const { container } = render(<Button>Test Button</Button>)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('Card component should not have accessibility violations', async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Test Card</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Test content</p>
        </CardContent>
      </Card>
    )
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('Input component should not have accessibility violations', async () => {
    const { container } = render(
      <div>
        <label htmlFor="test-input">Test Label</label>
        <Input id="test-input" placeholder="Test input" />
      </div>
    )
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('Form with proper labels should not have accessibility violations', async () => {
    const { container } = render(
      <form>
        <div>
          <label htmlFor="name">Name</label>
          <Input id="name" type="text" />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <Input id="email" type="email" />
        </div>
        <Button type="submit">Submit</Button>
      </form>
    )
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })
})