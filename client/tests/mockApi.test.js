import { describe, it, expect, beforeEach } from 'vitest'
import * as api from '../src/lib/mockApi'

beforeEach(async () => {
  await api.clearData()
})

describe('mockApi', () => {
  it('creates and fetches a project', async () => {
    const p = await api.createProject({ name: 'X', owner: 'Y', status: 'Draft' })
    const list = await api.fetchProjects()
    expect(list.find((x) => x.id === p.id)).toBeTruthy()
  })

  it('deletes a project and its tasks/docs', async () => {
    const p = await api.createProject({ name: 'ToDelete', owner: 'Z', status: 'Draft' })
    await api.createTask(p.id, { title: 'task1' })
    await api.addDocument(p.id, { name: 'doc1', dataUrl: 'data:' })

    await api.deleteProject(p.id)

    const projects = await api.fetchProjects()
    expect(projects.find((x) => x.id === p.id)).toBeUndefined()

    const tasks = await api.fetchTasks(p.id)
    expect(tasks.length).toBe(0)

    const docs = await api.fetchDocuments(p.id)
    expect(docs.length).toBe(0)
  })
})
