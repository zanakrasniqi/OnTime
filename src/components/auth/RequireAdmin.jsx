import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/authContext'

// Vetëm për admin. Një përdorues i zakonshëm kthehet te faqja kryesore.
function RequireAdmin() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/" replace />
  return user.role === 'admin' ? <Outlet /> : <Navigate to="/" replace />
}

export default RequireAdmin
