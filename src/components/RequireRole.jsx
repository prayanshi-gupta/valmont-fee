import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

/**
 * RequireRole — demo-only route gating. This is NOT real security: it
 * just checks the Context's current demo user before rendering a page,
 * the same way Evaluation 1 used a `role` state variable to decide
 * which dashboard to show. A production app would need a real,
 * server-verified session.
 */
function RequireRole({ role, children }) {
  const { user } = useAuth()
  if (!user || user.role !== role) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default RequireRole
