import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/authContext'

// Faqet brenda këtij komponenti shihen vetëm nga përdoruesit e kyçur.
// Vizitori (ose kush sapo doli) kthehet te faqja prezantuese.
function RequireUser() {
  const { user } = useAuth()
  return user ? <Outlet /> : <Navigate to="/" replace />
}

export default RequireUser
