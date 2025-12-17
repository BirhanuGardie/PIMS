import React from 'react'

const Filters = ({ status, onStatus, owner, onOwner, sort, onSort, owners = [] }) => {
  return (
    <div className="flex flex-col md:flex-row gap-2 md:items-center md:gap-3">
      <select value={status} onChange={(e) => onStatus(e.target.value)} className="form-select">
        <option value="">All statuses</option>
        <option>Active</option>
        <option>Planning</option>
        <option>Draft</option>
        <option>Completed</option>
      </select>

      <select value={owner} onChange={(e) => onOwner(e.target.value)} className="form-select">
        <option value="">All owners</option>
        {owners.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>

      <select value={sort} onChange={(e) => onSort(e.target.value)} className="form-select">
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="name-asc">Name A–Z</option>
        <option value="name-desc">Name Z–A</option>
      </select>
    </div>
  )
}

export default Filters
