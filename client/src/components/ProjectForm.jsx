import React, { useState, useEffect } from 'react'

const ProjectForm = ({ initial = {}, onSave, onCancel }) => {
  const [name, setName] = useState('')
  const [owner, setOwner] = useState('')
  const [status, setStatus] = useState('Active')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initial) {
      setName(initial.name || '')
      setOwner(initial.owner || '')
      setStatus(initial.status || 'Active')
      setDescription(initial.description || '')
    }
  }, [initial])

  function validate() {
    const e = {}
    if (!name.trim()) e.name = 'Name is required'
    if (!owner.trim()) e.owner = 'Owner is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function submit(e) {
    e && e.preventDefault()
    if (!validate()) return
    onSave({ name: name.trim(), owner: owner.trim(), status, description: description.trim() })
  }

  return (
    <form onSubmit={submit} className="space-y-3 card">
      <div>
        <label className="block text-sm font-medium text-slate-700">Name</label>
        <input className="form-input" value={name} onChange={(e) => setName(e.target.value)} />
        {errors.name && <div className="text-xs text-red-600 mt-1">{errors.name}</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Owner</label>
        <input className="form-input" value={owner} onChange={(e) => setOwner(e.target.value)} />
        {errors.owner && <div className="text-xs text-red-600 mt-1">{errors.owner}</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Status</label>
        <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Active</option>
          <option>Planning</option>
          <option>Draft</option>
          <option>Completed</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Description</label>
        <textarea className="form-input" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="flex gap-2">
        <button type="submit" className="btn-primary">Save</button>
        <button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

export default ProjectForm
