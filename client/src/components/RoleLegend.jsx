import React from 'react'

const RoleLegend = () => {
  return (
    <div className="rounded-md border p-3 bg-white text-sm text-slate-700">
      <h4 className="font-semibold mb-2">Role legend</h4>
      <div className="space-y-1">
        <div><span className="inline-block w-3 h-3 rounded-full bg-indigo-500 mr-2 align-middle"/> <strong>admin</strong> — full access (manage users, delete projects)</div>
        <div><span className="inline-block w-3 h-3 rounded-full bg-amber-500 mr-2 align-middle"/> <strong>editor</strong> — create and edit content (no user management)</div>
        <div><span className="inline-block w-3 h-3 rounded-full bg-slate-400 mr-2 align-middle"/> <strong>guest</strong> — read-only access</div>
      </div>
    </div>
  )
}

export default RoleLegend
