import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import * as api from '../lib/mockApi'
import ProjectForm from '../components/ProjectForm'
import { useAuth } from '../context/AuthProvider'
import { useToast } from '../context/ToastProvider' 
import ConfirmationModal from '../components/ConfirmationModal' 

const TaskInput = ({ onAdd }) => {
  const [text, setText] = useState('')
  return (
    <div className="flex gap-2">
      <input value={text} onChange={(e) => setText(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Task title" />
      <button className="btn btn-primary" onClick={() => { if (text.trim()) { onAdd(text); setText('') } }}>Add</button>
    </div>
  )
}

const Documents = ({ projectId, onChange, onDelete }) => {
  const [docs, setDocs] = useState([])
  const { show } = useToast()
  const [docToDelete, setDocToDelete] = useState(null)
  const { user } = useAuth()
  const canEdit = user && (user.role === 'admin' || user.role === 'editor')

  useEffect(() => {
    api.fetchDocuments(projectId).then((list) => setDocs(list || []))
  }, [projectId])

  function handleUpload(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const dataUrl = ev.target.result
      api.addDocument(projectId, { name: file.name, dataUrl }).then((d) => {
        setDocs((s) => [d, ...s])
        onChange && onChange()
        show(`Uploaded document: ${d.name}`)
      })
    }
    reader.readAsDataURL(file)
  }

  function handleDeleteDocument(id) {
    if (onDelete) return onDelete(id)
    setDocToDelete(id)
  }

  function confirmDeleteDocument() {
    if (!docToDelete) return
    api.deleteDocument(docToDelete).then(() => {
      setDocs((s) => s.filter((d) => d.id !== docToDelete))
      show('Deleted document')
      setDocToDelete(null)
      onChange && onChange()
    })
  }

  return (
    <div className="space-y-2">
      <ConfirmationModal open={!!docToDelete} title="Delete document" message="This will permanently delete the document." confirmLabel="Delete document" onConfirm={confirmDeleteDocument} onCancel={() => setDocToDelete(null)} />

      <label className="block text-sm font-medium">Upload document</label>
      <input type="file" onChange={handleUpload} />

      <div className="space-y-1 mt-2">
        {docs.length === 0 ? (
          <div className="text-slate-600">No documents</div>
        ) : (
          docs.map((d) => (
            <div key={d.id} className="p-2 border rounded bg-white flex items-center justify-between">
              <div>{d.name}</div>
              <div className="flex items-center gap-2">
                <a className="text-sky-600 text-sm" href={d.dataUrl} target="_blank" rel="noreferrer">Open</a>
                {canEdit ? <button className="text-xs px-2 py-1 border rounded text-red-600" onClick={() => handleDeleteDocument(d.id)}>Delete</button> : null}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
} 

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const isAdmin = user && user.role === 'admin'
  const canEdit = user && (user.role === 'admin' || user.role === 'editor')
  const { show } = useToast()

  const [project, setProject] = useState(null)
  const [tasks, setTasks] = useState([])
  const [docs, setDocs] = useState([])
  const [editing, setEditing] = useState(false)

  const [confirmState, setConfirmState] = useState({ open: false, title: '', message: '', confirmLabel: 'Delete', onConfirm: null })

  function openConfirm({ title = 'Confirm', message = '', confirmLabel = 'Delete', onConfirm = () => {} }) {
    setConfirmState({ open: true, title, message, confirmLabel, onConfirm })
  }

  function closeConfirm() {
    setConfirmState((s) => ({ ...s, open: false }))
  }

  useEffect(() => {
    api.fetchProject(id).then((p) => setProject(p))
    api.fetchTasks(id).then((list) => setTasks(list || []))
    api.fetchDocuments(id).then((list) => setDocs(list || []))
  }, [id])

  function addTask(title) {
    api.createTask(id, { title }).then((t) => {
      setTasks((s) => [t, ...s])
      show(`Added task: ${t.title}`)
    })
  }

  function updateTask(idT, patch) {
    api.updateTask(idT, patch).then((updated) => {
      setTasks((s) => s.map((t) => (t.id === idT ? updated : t)))
      show(`Updated task: ${updated.title} (${updated.status})`)
    })
  }

  function deleteTask(idT) {
    openConfirm({
      title: 'Delete task',
      message: 'This will permanently remove the task.',
      confirmLabel: 'Delete task',
      onConfirm: () => api.deleteTask(idT).then(() => {
        setTasks((s) => s.filter((t) => t.id !== idT))
        show('Deleted task')
        closeConfirm()
      }),
    })
  }

  function onDocumentChange() {
    api.fetchDocuments(id).then((list) => setDocs(list || []))
  }

  function handleProjectSave(data) {
    api.updateProject(id, data).then((updated) => {
      setProject(updated)
      setEditing(false)
      show('Project updated')
    })
  }

  function handleProjectDelete() {
    openConfirm({
      title: 'Delete project',
      message: 'This will delete the project and all related tasks and documents. This action cannot be undone.',
      confirmLabel: 'Delete project',
      onConfirm: () => api.deleteProject(id).then(() => {
        show('Project deleted')
        closeConfirm()
        navigate('/projects')
      }),
    })
  }

  const taskCount = tasks.length
  const docCount = docs.length

  return (
    <div className="space-y-4">
      <ConfirmationModal open={confirmState.open} title={confirmState.title} message={confirmState.message} confirmLabel={confirmState.confirmLabel} onConfirm={confirmState.onConfirm} onCancel={closeConfirm} />

      {!project ? (
        <div className="text-slate-600">Project not found</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1 lg:sticky lg:top-24">
            <div className="rounded-lg border bg-white p-4">
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <div className="text-sm text-slate-600">Owner: <strong className="text-slate-800">{project.owner}</strong></div>
              <div className="mt-2 text-sm">Status: <span className="inline-block px-2 py-0.5 text-xs rounded-md bg-slate-100">{project.status}</span></div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-700">
                  <div>Tasks</div>
                  <div className="font-medium">{taskCount}</div>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-700">
                  <div>Documents</div>
                  <div className="font-medium">{docCount}</div>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                {canEdit ? <button className="btn btn-primary" onClick={() => setEditing(true)}>Edit</button> : null}
                {isAdmin ? (
                  <button className="px-3 py-1 border rounded text-red-600" onClick={handleProjectDelete}>Delete</button>
                ) : null}
              </div>
            </div>

            <div className="mt-4 rounded-lg border bg-white p-4">
              <h4 className="font-semibold mb-2">Quick Actions</h4>
              <div className="flex flex-col gap-2">
                <button className="px-2 py-1 border rounded text-sm" onClick={() => api.createTask(id, { title: 'Quick task' }).then((t) => { setTasks((s) => [t, ...s]); show('Quick task created') })}>Add quick task</button>
                <button className="px-2 py-1 border rounded text-sm" onClick={() => api.seedData().then(() => show('Seeded example data'))}>Seed demo data</button>
              </div>
            </div>
          </aside>

          <main className="lg:col-span-3">
            {editing ? (
              <ProjectForm initial={project} onSave={handleProjectSave} onCancel={() => setEditing(false)} />
            ) : (
              <div className="rounded-lg border bg-white p-4">
                <h2 className="text-xl font-semibold">Overview</h2>
                <p className="mt-2 text-slate-700">{project.description}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="rounded-lg border bg-white p-4">
                <h3 className="font-semibold mb-2">Tasks</h3>
                <TaskInput onAdd={addTask} />
                <div className="mt-3 space-y-2">
                  {tasks.length === 0 ? <div className="text-slate-600">No tasks</div> : tasks.map((t) => (
                    <div key={t.id} className="p-2 border rounded flex items-center justify-between">
                      <div>{t.title}</div>
                      <div className="flex items-center gap-2">
                        <select className="text-xs p-1 border rounded" value={t.status} onChange={(e) => updateTask(t.id, { status: e.target.value })}>
                          <option value="todo">todo</option>
                          <option value="in-progress">in-progress</option>
                          <option value="done">done</option>
                        </select>
                        <button className="text-xs px-2 py-1 border rounded text-red-600" onClick={() => deleteTask(t.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border bg-white p-4">
                <h3 className="font-semibold mb-2">Documents</h3>
                <Documents projectId={id} onChange={onDocumentChange} onDelete={(docId) => openConfirm({ title: 'Delete document', message: 'This will permanently delete the document.', confirmLabel: 'Delete document', onConfirm: () => api.deleteDocument(docId).then(() => { onDocumentChange(); show('Deleted document'); closeConfirm() }) })} />
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  )
}

export default ProjectDetail
