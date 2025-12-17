import React from 'react'

const StatusCard = ({ title, subtitle, count, color = 'from-sky-500 to-indigo-600', icon, href }) => {
  return (
    <div className={`status-card bg-gradient-to-r ${color} text-white` + (href ? ' hover:shadow-lg transition' : '')}>
      <div className="status-card-inner">
        <div>
          <div className="text-sm opacity-90">{subtitle}</div>
          <div className="text-3xl font-bold mt-3">{count}</div>
          <div className="mt-2 text-sm opacity-90">{title}</div>
        </div>

        <div className="status-card-icon" aria-hidden>
          {icon}
        </div>
      </div>
    </div>
  )
}

export default StatusCard
