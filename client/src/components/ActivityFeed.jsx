import React, { useEffect, useState } from 'react'
import * as api from '../lib/mockApi'

const ActivityItem = ({ a }) => {
  const d = new Date(a.ts)
  return (
    <div className="p-2 border-b last:border-b-0 text-sm flex items-start justify-between">
      <div>
        <div className="text-slate-700">{a.message}</div>
        <div className="text-xs text-slate-500">{d.toLocaleString()}</div>
      </div>
      <div className="text-xs text-slate-400">{a.type}</div>
    </div>
  )
}

const ActivityFeed = ({ limit = 10 }) => {
  const [items, setItems] = useState([])

  useEffect(() => {
    let mounted = true
    api.fetchActivity(limit).then((list) => {
      if (mounted) setItems(list)
    })
    return () => (mounted = false)
  }, [limit])

  return (
    <div>
      <h4 className="font-medium mb-2">Recent Activity</h4>
      <div className="rounded-lg border bg-white">
        {items.length === 0 ? (
          <div className="p-3 text-slate-600">No activity yet</div>
        ) : (
          items.map((a) => <ActivityItem a={a} key={a.id} />)
        )}
      </div>
    </div>
  )
}

export default ActivityFeed
