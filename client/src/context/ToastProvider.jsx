import React, { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext(null)
export const useToast = () => useContext(ToastContext)

let nextId = 1
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const show = useCallback((msg, opts = {}) => {
    const id = `toast${nextId++}`
    const t = { id, msg, ...opts }
    setToasts((s) => [t, ...s])
    if (!opts.persistent) setTimeout(() => setToasts((s) => s.filter((x) => x.id !== id)), opts.duration || 3000)
  }, [])

  const dismiss = useCallback((id) => setToasts((s) => s.filter((x) => x.id !== id)), [])

  return (
    <ToastContext.Provider value={{ show, dismiss }}>
      {children}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((t) => (
          <div key={t.id} className="bg-white border p-3 rounded shadow text-sm max-w-xs">
            <div className="text-slate-800">{t.msg}</div>
            <div className="text-xs text-slate-500 mt-1"><button className="underline" onClick={() => dismiss(t.id)}>Dismiss</button></div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
