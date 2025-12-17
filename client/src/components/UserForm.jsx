import React, { useState, useEffect } from 'react'

const UserForm = ({ initial = {}, onSave, onCancel }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('guest')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initial) {
      setName(initial.name || '')
      setEmail(initial.email || '')
      setRole(initial.role || 'guest')
    }
  }, [initial])

  function validate() {
    const e = {}
    if (!name.trim()) e.name = 'Name is required'
    if (email && !/^[^@]+@[^@]+\.[^@]+$/.test(email)) e.email = 'Invalid email'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function submit(e) {
    e && e.preventDefault()
    if (!validate()) return
    onSave({ name: name.trim(), email: email.trim(), role })
  }

  return (
    <form onSubmit={submit} className="space-y-3 card">
      <div>
        <label className="block text-sm font-medium text-slate-700">Name</label>
        <input className="form-input" value={name} onChange={(e) => setName(e.target.value)} />
        {errors.name && <div className="text-xs text-red-600 mt-1">{errors.name}</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Email</label>
        <input className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} />
        {errors.email && <div className="text-xs text-red-600 mt-1">{errors.email}</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Role</label>
        <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="guest">guest</option>
          <option value="editor">editor</option>
          <option value="admin">admin</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button type="submit" className="btn btn-primary">Save</button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

export default UserForm
