import React, { createContext, useContext, useState, useEffect } from 'react'
import * as api from '../lib/mockApi'

const AuthContext = createContext(null)

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const raw = localStorage.getItem('pims:user')
    if (raw) setUser(JSON.parse(raw))
  }, [])

  async function signInAs(role = 'guest') {
    const u = { id: `u_temp_${Date.now()}`, name: role === 'admin' ? 'Admin User' : 'Guest', role }
    localStorage.setItem('pims:user', JSON.stringify(u))
    setUser(u)
    return u
  }

  async function signInAsUser(id) {
    const u = await api.fetchUser(id)
    if (u) {
      localStorage.setItem('pims:user', JSON.stringify(u))
      setUser(u)
    }
    return u
  }

  function signOut() {
    localStorage.removeItem('pims:user')
    setUser(null)
  }

  const value = { user, signInAs, signInAsUser, signOut }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
