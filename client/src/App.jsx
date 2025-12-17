
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Users from './pages/Users'
import { useAuth } from './context/AuthProvider'

const App = () => {
  const { user } = useAuth()

  return (
    <Layout>
      <div className="mb-4">
        <div className="text-sm text-slate-500">Quick links: <Link to="/projects" className="text-sky-600">Projects</Link></div>
      </div>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />

        {/* simple protected route example: only admin can visit /admin */}
        <Route path="/admin" element={user && user.role === 'admin' ? <div>Admin area</div> : <Navigate to="/" replace />} />
        <Route path="/users" element={user && user.role === 'admin' ? <Users /> : <Navigate to="/" replace />} />

        <Route path="*" element={<div>Not found</div>} />
      </Routes>
    </Layout>
  )
}
export default App
