const SEED_PROJECTS = [
  { id: 'p1', name: 'Website Redesign', owner: 'Alice', status: 'Active', description: 'Redesign the marketing website' },
  { id: 'p2', name: 'Mobile App', owner: 'Bob', status: 'Planning', description: 'Native mobile app for iOS/Android' },
]

const STORAGE_KEY = 'pims:projects'
const TASKS_KEY = 'pims:tasks'
const DOCS_KEY = 'pims:docs'
const USERS_KEY = 'pims:users'

function readStorage(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    return null
  }
}

function writeStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

export function seedData() {
  writeStorage(STORAGE_KEY, SEED_PROJECTS)
  writeStorage(TASKS_KEY, [])
  writeStorage(DOCS_KEY, [])
  const defaultUsers = [{ id: 'u_admin', name: 'Admin User', email: 'admin@example.com', role: 'admin' }, { id: 'u_guest', name: 'Guest User', email: 'guest@example.com', role: 'guest' }]
  writeStorage(USERS_KEY, defaultUsers)
  return Promise.resolve(SEED_PROJECTS)
}

export function fetchProjects() {
  const data = readStorage(STORAGE_KEY)
  if (data) return Promise.resolve(data)
  return seedData()
}

export function fetchProject(id) {
  const data = readStorage(STORAGE_KEY) || SEED_PROJECTS
  const p = data.find((x) => x.id === id)
  return Promise.resolve(p)
}

// Users
export function fetchUsers() {
  const data = readStorage(USERS_KEY)
  if (data) return Promise.resolve(data)
  // if not present, seed defaults
  seedData()
  return Promise.resolve(readStorage(USERS_KEY) || [])
}

export function fetchUser(id) {
  const all = readStorage(USERS_KEY) || []
  return Promise.resolve(all.find((u) => u.id === id))
}

export function createUser(user) {
  const all = readStorage(USERS_KEY) || []
  const u = { id: `u${Date.now()}`, name: user.name, email: user.email || '', role: user.role || 'guest' }
  const next = [u, ...all]
  writeStorage(USERS_KEY, next)
  logActivity({ type: 'user:create', message: `Created user ${u.name}` })
  return Promise.resolve(u)
}

export function updateUser(id, patch) {
  const all = readStorage(USERS_KEY) || []
  const next = all.map((u) => (u.id === id ? { ...u, ...patch } : u))
  writeStorage(USERS_KEY, next)
  const updated = next.find((u) => u.id === id)
  logActivity({ type: 'user:update', message: `Updated user ${updated.name}` })
  return Promise.resolve(updated)
}

export function deleteUser(id) {
  const all = readStorage(USERS_KEY) || []
  const user = all.find((u) => u.id === id)
  const next = all.filter((u) => u.id !== id)
  writeStorage(USERS_KEY, next)
  logActivity({ type: 'user:delete', message: `Deleted user ${user ? user.name : id}` })
  return Promise.resolve(true)
}

export function createProject(project) {
  const data = readStorage(STORAGE_KEY) || []
  const newProject = { id: `p${Date.now()}`, ...project }
  const next = [newProject, ...data]
  writeStorage(STORAGE_KEY, next)
  logActivity({ type: 'project:create', message: `Created project ${newProject.name}` })
  return Promise.resolve(newProject)
}

export function updateProject(id, patch) {
  const data = readStorage(STORAGE_KEY) || []
  const next = data.map((p) => (p.id === id ? { ...p, ...patch } : p))
  writeStorage(STORAGE_KEY, next)
  const updated = next.find((p) => p.id === id)
  logActivity({ type: 'project:update', message: `Updated project ${updated.name}` })
  return Promise.resolve(updated)
}

export function clearData() {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(TASKS_KEY)
  localStorage.removeItem(DOCS_KEY)
  return Promise.resolve()
}

// Tasks
export function fetchTasks(projectId) {
  const all = readStorage(TASKS_KEY) || []
  return Promise.resolve(all.filter((t) => t.projectId === projectId))
}

export function createTask(projectId, task) {
  const all = readStorage(TASKS_KEY) || []
  const t = { id: `t${Date.now()}`, projectId, title: task.title, status: 'todo' }
  const next = [t, ...all]
  writeStorage(TASKS_KEY, next)
  logActivity({ type: 'task:create', message: `Created task "${t.title}" on project ${projectId}` })
  return Promise.resolve(t)
}

// Documents
export function fetchDocuments(projectId) {
  const all = readStorage(DOCS_KEY) || []
  return Promise.resolve(all.filter((d) => d.projectId === projectId))
}

export function addDocument(projectId, doc) {
  const all = readStorage(DOCS_KEY) || []
  const d = { id: `d${Date.now()}`, projectId, name: doc.name, dataUrl: doc.dataUrl }
  const next = [d, ...all]
  writeStorage(DOCS_KEY, next)
  logActivity({ type: 'document:create', message: `Added document ${d.name} to project ${projectId}` })
  return Promise.resolve(d)
}

// delete project + related tasks & documents
export function deleteProject(id) {
  const projects = readStorage(STORAGE_KEY) || []
  const project = projects.find((p) => p.id === id)
  const next = projects.filter((p) => p.id !== id)
  writeStorage(STORAGE_KEY, next)

  // remove dependent tasks & docs
  const tasks = (readStorage(TASKS_KEY) || []).filter((t) => t.projectId !== id)
  writeStorage(TASKS_KEY, tasks)

  const docs = (readStorage(DOCS_KEY) || []).filter((d) => d.projectId !== id)
  writeStorage(DOCS_KEY, docs)

  logActivity({ type: 'project:delete', message: `Deleted project ${project ? project.name : id}` })

  return Promise.resolve(true)
}

// Tasks: update & delete
export function updateTask(id, patch) {
  const all = readStorage(TASKS_KEY) || []
  const next = all.map((t) => (t.id === id ? { ...t, ...patch } : t))
  writeStorage(TASKS_KEY, next)
  const updated = next.find((t) => t.id === id)
  logActivity({ type: 'task:update', message: `Updated task "${updated.title}"` })
  return Promise.resolve(updated)
}

export function deleteTask(id) {
  const all = readStorage(TASKS_KEY) || []
  const task = all.find((t) => t.id === id)
  const next = all.filter((t) => t.id !== id)
  writeStorage(TASKS_KEY, next)
  logActivity({ type: 'task:delete', message: `Deleted task "${task ? task.title : id}"` })
  return Promise.resolve(true)
}

// Documents: delete
export function deleteDocument(id) {
  const all = readStorage(DOCS_KEY) || []
  const doc = all.find((d) => d.id === id)
  const next = all.filter((d) => d.id !== id)
  writeStorage(DOCS_KEY, next)
  logActivity({ type: 'document:delete', message: `Deleted document ${doc ? doc.name : id}` })
  return Promise.resolve(true)
}

// Activity log
const ACT_KEY = 'pims:activity'

function logActivity(entry) {
  const all = readStorage(ACT_KEY) || []
  const e = { id: `a${Date.now()}`, ts: Date.now(), ...entry }
  writeStorage(ACT_KEY, [e, ...all])
}

export function fetchActivity(limit = 20) {
  const all = readStorage(ACT_KEY) || []
  return Promise.resolve((all || []).slice(0, limit))
}

export function clearActivity() {
  writeStorage(ACT_KEY, [])
  return Promise.resolve()
}
