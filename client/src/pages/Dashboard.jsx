import React, { useEffect, useState } from 'react'
import * as api from '../lib/mockApi'
import ActivityFeed from '../components/ActivityFeed'
import StatusChart from '../components/StatusChart'
import { useAuth } from '../context/AuthProvider'
import { useToast } from '../context/ToastProvider'

import StatusCard from '../components/StatusCard'

const Breakdown = ({ data = {} }) => {
  const pairs = Object.entries(data)
  const total = pairs.reduce((s, [, v]) => s + v, 0) || 1
  return (
    <div className="space-y-2">
      {pairs.map(([k, v]) => (
        <div key={k} className="flex items-center gap-2">
          <div className="w-32 text-sm text-slate-600">{k}</div>
          <div className="flex-1 bg-slate-100 h-3 rounded overflow-hidden">
            <div className="bg-sky-600 h-3 rounded" style={{ width: `${Math.round((v / total) * 100)}%` }} />
          </div>
          <div className="w-12 text-right text-sm">{v}</div>
        </div>
      ))}
    </div>
  )
}

const Dashboard = () => {
  const [projectsCount, setProjectsCount] = useState(0)
  const [tasksCount, setTasksCount] = useState(0)
  const [docsCount, setDocsCount] = useState(0)
  const [statusBreakdown, setStatusBreakdown] = useState({})
  const [ownersCount, setOwnersCount] = useState(0)
  const { user } = useAuth()
  const isAdmin = user && user.role === 'admin'
  const { show } = useToast()

  useEffect(() => {
    async function load() {
      const projects = await api.fetchProjects()
      const tasksAll = []
      for (const p of projects) {
        const tasks = await api.fetchTasks(p.id)
        tasksAll.push(...tasks)
      }
      const docsAll = []
      for (const p of projects) {
        const docs = await api.fetchDocuments(p.id)
        docsAll.push(...docs)
      }

      setProjectsCount(projects.length)
      setTasksCount(tasksAll.length)
      setDocsCount(docsAll.length)
      setOwnersCount(new Set(projects.map((p) => p.owner)).size)

      const breakdown = projects.reduce((acc, p) => {
        acc[p.status] = (acc[p.status] || 0) + 1
        return acc
      }, {})
      setStatusBreakdown(breakdown)
    }

    load()
  }, [])

  const ClearActivityButton = () => {
    if (!isAdmin) return null
    return (
      <button className="px-3 py-1 border rounded text-sm text-red-600" onClick={() => api.clearActivity().then(() => show('Activity cleared'))}>Clear activity</button>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold">Dashboard</h1>
          <div className="text-sm text-slate-500 mt-1">Overview of projects and activities</div>
        </div>

        <div className="flex items-center gap-3">
          <button className="btn btn-ghost">Refresh</button>
          <button className="btn btn-primary">New project</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatusCard subtitle="All projects" title="Website Redesign" count={statusBreakdown['Active'] || 0} color="from-sky-500 to-indigo-600" icon={<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M12 2v20" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 12h14" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>} />

        <StatusCard subtitle="Planning" title="Mobile App" count={statusBreakdown['Planning'] || 0} color="from-purple-600 to-fuchsia-600" icon={<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M12 6v12" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>} />

        <StatusCard subtitle="Draft" title="Docs" count={statusBreakdown['Draft'] || 0} color="from-red-500 to-red-600" icon={<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M6 3h12v18H6z" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>} />

        <StatusCard subtitle="Completed" title="Closed" count={statusBreakdown['Completed'] || 0} color="from-violet-600 to-indigo-600" icon={<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>} />

        <StatusCard subtitle="Team" title="Owners" count={ownersCount} color="from-teal-500 to-cyan-600" icon={<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M12 12a4 4 0 100-8 4 4 0 000 8z" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 20v-1a4 4 0 014-4h4a4 4 0 014 4v1" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>} />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-lg font-medium mb-2">Recent Activity</h3>
          <ActivityFeed />
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-lg font-medium mb-2">Upcoming & Notes</h3>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-slate-50">No upcoming items</div>
            <div className="p-3 rounded-lg bg-slate-50">Quick note: Use the Users page to manage roles.</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
