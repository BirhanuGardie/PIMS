import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'
import RoleLegend from './RoleLegend'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const Layout = ({ children }) => {
  const { user, signInAs, signOut } = useAuth()
  const [sidebarOpen, setSidebarOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onToggleSidebar={() => setSidebarOpen((s) => !s)} />

      <div className="container">
        <div className="flex">
          <Sidebar collapsed={!sidebarOpen} onClose={() => setSidebarOpen(false)} />

          <main className="flex-1 ml-0 md:ml-6 mt-6">{children}</main>
        </div>
      </div>
    </div>
  )
}

export default Layout
