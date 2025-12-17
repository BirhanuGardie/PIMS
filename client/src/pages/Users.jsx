import React, { useEffect, useState } from 'react'
import * as api from '../lib/mockApi'
import UserForm from '../components/UserForm'
import ConfirmationModal from '../components/ConfirmationModal'
import { useAuth } from '../context/AuthProvider'
import { useToast } from '../context/ToastProvider'
import RoleLegend from '../components/RoleLegend'

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [confirmState, setConfirmState] = useState({ open: false, title: '', message: '', confirmLabel: 'Delete', onConfirm: null })
  const { user: current, signInAsUser } = useAuth()
  const { show } = useToast()

  useEffect(() => {
    refresh()
  }, [])

  function refresh() {
    setLoading(true)
    api.fetchUsers().then((list) => {
      setUsers(list)
      setLoading(false)
    })
  }

  function handleNew() {
    setEditing(null)
    setShowForm(true)
  }

  function handleEdit(u) {
    setEditing(u)
    setShowForm(true)
  }

  function openConfirm(opts) {
    setConfirmState({ ...opts, open: true })
  }
  function closeConfirm() { setConfirmState((s) => ({ ...s, open: false })) }

  function handleDelete(u) {
    openConfirm({ title: 'Delete user', message: `Delete user ${u.name}?`, confirmLabel: 'Delete', onConfirm: () => api.deleteUser(u.id).then(() => { refresh(); closeConfirm(); show('Deleted user') }) })
  }

  function handleSave(data) {
    if (editing) {
      api.updateUser(editing.id, data).then(() => { setShowForm(false); refresh(); show('Updated user') })
    } else {
      api.createUser(data).then(() => { setShowForm(false); refresh(); show('Created user') })
    }
  }

  if (!current || current.role !== 'admin') return <div className="text-slate-600">Access denied</div>

  return (
    <div className="space-y-4">
      <ConfirmationModal open={confirmState.open} title={confirmState.title} message={confirmState.message} confirmLabel={confirmState.confirmLabel} onConfirm={confirmState.onConfirm} onCancel={closeConfirm} />

      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold">Users</h2>
        <div className="flex items-center gap-3">
          <div className="hidden md:block w-56"><RoleLegend /></div>
          <button className="btn btn-primary" onClick={handleNew}>New user</button>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="p-4 text-slate-600">Loading…</div>
        ) : users.length === 0 ? (
          <div className="p-4 text-slate-600">No users</div>
        ) : (
          users.map((u) => (
            <div key={u.id} className="flex items-center justify-between p-3 border-b last:border-b-0">
              <div>
                <div className="font-medium text-slate-800">{u.name} <span className="text-xs text-slate-500">{u.email}</span></div>
                <div className="text-xs text-slate-500">Role: <strong className="text-slate-700">{u.role}</strong></div>
              </div>

              <div className="flex items-center gap-2">
                <button className="text-xs px-2 py-1 border rounded" onClick={() => handleEdit(u)}>Edit</button>
                <button className="text-xs px-2 py-1 border rounded text-red-600" onClick={() => handleDelete(u)}>Delete</button>
                <button className="text-xs px-2 py-1 border rounded" onClick={() => signInAsUser(u.id).then(() => { location.reload() })}>Sign in as</button>
              </div>
            </div>
          ))
        )}
      </div>

      {showForm && <UserForm initial={editing} onSave={handleSave} onCancel={() => setShowForm(false)} />}
    </div>
  )
}

export default Users
