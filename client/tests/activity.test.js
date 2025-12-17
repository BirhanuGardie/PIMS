import { describe, it, expect, beforeEach } from 'vitest'
import * as api from '../src/lib/mockApi'

beforeEach(async () => {
  await api.clearData()
})

describe('activity logging', () => {
  it('logs project creation and deletion', async () => {
    const p = await api.createProject({ name: 'ActProj', owner: 'A', status: 'Active' })
    const acts1 = await api.fetchActivity()
    expect(acts1.some((a) => a.message.includes('Created project'))).toBeTruthy()

    await api.deleteProject(p.id)
    const acts2 = await api.fetchActivity()
    expect(acts2.some((a) => a.message.includes('Deleted project'))).toBeTruthy()
  })
})
