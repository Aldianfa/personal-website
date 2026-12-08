import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminAuthProvider, RequireAdmin } from '../../components/admin/AdminAuthContext'
import AdminLayout from '../../components/admin/AdminLayout'
import AdminLogin from './AdminLogin'
import AdminProjects from './AdminProjects'
import AdminProjectEditor from './AdminProjectEditor'
import AdminTechnologies from './AdminTechnologies'

export default function AdminRoutes() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route path="login" element={<AdminLogin />} />
        <Route
          element={
            <RequireAdmin>
              <AdminLayout />
            </RequireAdmin>
          }
        >
          <Route index element={<Navigate to="/admin/projects" replace />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="projects/new" element={<AdminProjectEditor />} />
          <Route path="projects/:slug" element={<AdminProjectEditor />} />
          <Route path="technologies" element={<AdminTechnologies />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin/projects" replace />} />
      </Routes>
    </AdminAuthProvider>
  )
}
