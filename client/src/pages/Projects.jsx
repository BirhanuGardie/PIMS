import React, { useEffect, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import * as api from '../lib/mockApi'
import ProjectForm from '../components/ProjectForm'
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import { useAuth } from '../context/AuthProvider'
import { useToast } from '../context/ToastProvider'
import ConfirmationModal from '../components/ConfirmationModal'

const ProjectRow = ({ p, onEdit, onDelete, canEdit, isAdmin }) => (
  <div className="flex items-center justify-between p-3 border-b last:border-b-0">
    <div>
      <Link to={`/projects/${p.id}`} className="font-medium text-sky-600 hover:underline">{p.name}</Link>
      <div className="text-xs text-slate-500">Owner: {p.owner}</div>
    </div>

    <div className="flex items-center gap-2">
      <div className="text-sm text-slate-700">{p.status}</div>
      {canEdit && <button className="text-xs px-2 py-1 border rounded" onClick={() => onEdit(p)}>Edit</button>}
      {isAdmin && <button className="text-xs px-2 py-1 border rounded text-red-600" onClick={() => onDelete(p)}>Delete</button>}
    </div>
  </div>
)

const Projects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const { user } = useAuth()
  const isAdmin = user && user.role === 'admin'
  const canEdit = user && (user.role === 'admin' || user.role === 'editor')
  const { show } = useToast()

  const [confirmState, setConfirmState] = useState({ open: false, title: '', message: '', confirmLabel: 'Delete', onConfirm: null })

  function openConfirm({ title = 'Confirm', message = '', confirmLabel = 'Delete', onConfirm = () => {} }) {
    setConfirmState({ open: true, title, message, confirmLabel, onConfirm })
  }

  function closeConfirm() {
    setConfirmState((s) => ({ ...s, open: false }))
  }

  // filter/sort state
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [owner, setOwner] = useState('')
  const [sort, setSort] = useState('newest')

  useEffect(() => {
    let mounted = true
    api.fetchProjects().then((list) => {
      if (mounted) {
        setProjects(list)
        setLoading(false)
      }
    })
    return () => (mounted = false)
  }, [])

  function refresh() {
    setLoading(true)
    api.fetchProjects().then((list) => {
      setProjects(list)
      setLoading(false)
    })
  }

  function handleNew() {
    if (!canEdit) return
    setEditing(null)
    setShowForm(true)
  }

  function handleEdit(p) {
    setEditing(p)
    setShowForm(true)
  }

  function handleDelete(p) {
    openConfirm({
      title: 'Delete project',
      message: `Delete project "${p.name}"? This also removes tasks and documents. This action cannot be undone.`,
      confirmLabel: 'Delete project',
      onConfirm: () => api.deleteProject(p.id).then(() => {
        refresh()
        closeConfirm()
        show(`Deleted project ${p.name}`)
      }),
    })
  }

  function handleSave(data) {
    if (editing) {
      api.updateProject(editing.id, data).then(() => {
        setShowForm(false)
        refresh()
        show(`Updated project ${data.name}`)
      })
    } else {
      api.createProject(data).then(() => {
        setShowForm(false)
        refresh()
        show(`Created project ${data.name}`)
      })
    }
  }

  const owners = useMemo(() => {
    const set = new Set(projects.map((p) => p.owner))
    return Array.from(set)
  }, [projects])

  const filtered = useMemo(() => {
    let out = projects.slice()
    if (query) {
      const q = query.toLowerCase()
      out = out.filter((p) => p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q) || (p.owner || '').toLowerCase().includes(q))
    }
    if (status) out = out.filter((p) => p.status === status)
    if (owner) out = out.filter((p) => p.owner === owner)

    if (sort === 'name-asc') out.sort((a, b) => a.name.localeCompare(b.name))
    else if (sort === 'name-desc') out.sort((a, b) => b.name.localeCompare(a.name))
    else if (sort === 'oldest') out.sort((a, b) => a.id.localeCompare(b.id))
    else out.sort((a, b) => b.id.localeCompare(a.id)) // newest

    return out
  }, [projects, query, status, owner, sort])

  return (
    <div className="space-y-4">
      <ConfirmationModal open={confirmState.open} title={confirmState.title} message={confirmState.message} confirmLabel={confirmState.confirmLabel} onConfirm={confirmState.onConfirm} onCancel={closeConfirm} />

      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold">Projects</h2>
        <div className="flex gap-2">
          <button className="btn btn-primary text-sm" onClick={handleNew}>New Project</button>
          {isAdmin && <button className="rounded border px-3 py-1 text-sm" onClick={() => api.clearData().then(() => { refresh(); show('Data reset') })}>Reset Data</button>}
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <SearchBar value={query} onChange={setQuery} />
        <Filters status={status} onStatus={setStatus} owner={owner} onOwner={setOwner} sort={sort} onSort={setSort} owners={owners} />
      </div>

      {showForm && <ProjectForm initial={editing} onSave={handleSave} onCancel={() => setShowForm(false)} />}

      <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="p-4 text-slate-600">Loading…</div>
        ) : filtered.length === 0 ? (
          <div className="p-4 text-slate-600">No projects found</div>
        ) : (
          filtered.map((p) => (
            <ProjectRow key={p.id} p={p} onEdit={handleEdit} onDelete={handleDelete} isAdmin={isAdmin} canEdit={canEdit} />
          ))
        )}
      </div>
    </div>
  )
}

export default Projects
