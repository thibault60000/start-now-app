
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'

import { PageTitle } from '@/components/dashboard/page-title'


describe('Page', () => {
  it('renders a heading', () => {
    render(<PageTitle>
      Dashboard
    </PageTitle>)
 
    const heading = screen.getByRole('heading', { level: 1 })
 
    expect(heading).toBeInTheDocument()
  })
})