import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'
import { useToast } from '../context/ToastProvider'

const Navbar = ({ onToggleSidebar }) => {
  const { user, signOut, signInAs } = useAuth()
  const { show } = useToast()
  const navigate = useNavigate()

  function handleSignOut() {
    signOut()
    show('Signed out')
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="hamburger md:hidden" onClick={onToggleSidebar} aria-label="Toggle sidebar">☰</button>
        <div className="brand" onClick={() => navigate('/')}>PIMS</div>
        <div className="hidden md:block navbar-search">
          <input className="form-input" placeholder="Search projects, tasks..." />
        </div>
      </div>

      <div className="navbar-right">
        {user ? (
          <div className="user-area">
            <div className={`role-badge ${user.role}`}>{user.role}</div>
            <div className="ml-3 text-xs text-slate-600">Signed in as <strong className="text-slate-800">{user.name}</strong></div>
            <div className="ml-3">
              <button className="text-xs btn-ghost" onClick={() => signInAs('guest')}>Guest</button>
              <button className="text-xs btn-ghost" onClick={() => signInAs('admin')}>Admin</button>
              <button className="text-xs btn-ghost" onClick={handleSignOut}>Sign out</button>
            </div>
          </div>
        ) : (
          <div className="space-x-2">
            <button className="text-xs btn-ghost" onClick={() => signInAs('guest')}>Sign in</button>
            <button className="text-xs btn-ghost" onClick={() => signInAs('admin')}>Sign in as admin</button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
