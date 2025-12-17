import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Projects from '../src/pages/Projects'
import * as api from '../src/lib/mockApi'

beforeEach(async () => {
  await api.clearData()
  await api.seedData()
})

describe('Projects filters', () => {
  it('filters by query and status', async () => {
    render(<Projects />)

    // wait for list to load
    expect(await screen.findByText(/Website Redesign/i)).toBeTruthy()

    const search = screen.getByPlaceholderText(/Search/i)
    fireEvent.change(search, { target: { value: 'Mobile' } })
    expect(screen.queryByText(/Website Redesign/i)).toBeNull()
    expect(screen.getByText(/Mobile App/i)).toBeTruthy()

    const status = screen.getByDisplayValue('All statuses')
    fireEvent.change(status, { target: { value: 'Planning' } })
    expect(screen.getByText(/Mobile App/i)).toBeTruthy()
  })
})
