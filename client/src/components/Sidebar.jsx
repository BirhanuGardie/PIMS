import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'

const Sidebar = ({ collapsed = false, onClose }) => {
  const { user } = useAuth()

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`} aria-hidden={collapsed}>
      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>Dashboard</NavLink>
        <NavLink to="/projects" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>Projects</NavLink>
        <NavLink to="/tasks" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>Tasks</NavLink>
        <NavLink to="/documents" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>Documents</NavLink>
        {user && user.role === 'admin' ? (
          <NavLink to="/users" className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>Users</NavLink>
        ) : null}
      </nav>
      <div className="sidebar-footer">
        <button className="btn btn-ghost" onClick={onClose}>Close</button>
      </div>
    </aside>
  )
}

export default Sidebar
