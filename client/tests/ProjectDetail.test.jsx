import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProjectDetail from '../src/pages/ProjectDetail'

// Basic render smoke test
describe('ProjectDetail', () => {
  it('renders without crashing when no project is found', () => {
    render(<ProjectDetail />)
    expect(screen.getByText(/Project not found/i)).toBeTruthy()
  })
})
