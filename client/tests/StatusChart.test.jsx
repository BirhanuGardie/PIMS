import { describe, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

// mock react-chartjs-2 to avoid canvas issues in the test environment
vi.mock('react-chartjs-2', () => ({
  Doughnut: () => <div data-testid="doughnut" />,
}))

import StatusChart from '../src/components/StatusChart'

describe('StatusChart', () => {
  it('renders header and shows no data message when empty', () => {
    render(<StatusChart breakdown={{}} />)
    expect(screen.getByText(/Status distribution/i)).toBeTruthy()
    expect(screen.getByText(/No data/i)).toBeTruthy()
  })

  it('renders chart when data provided', () => {
    render(<StatusChart breakdown={{ Active: 2, Planning: 1 }} />)
    expect(screen.getByText(/Status distribution/i)).toBeTruthy()
    expect(screen.getByTestId('doughnut')).toBeTruthy()
  })
})
