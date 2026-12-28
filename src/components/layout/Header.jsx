import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Clock, LogOut } from 'lucide-react'
import { useAuth } from '../../context/authContext'
import ConfirmDialog from '../ui/ConfirmDialog'

const baseLinks = [
  { to: '/', label: 'Ballina' },
  { to: '/dokumentet', label: 'Dokumentet' },
  { to: '/faturat', label: 'Faturat' },
  { to: '/kalendari', label: 'Kalendari' },
]

function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [confirmLogout, setConfirmLogout] = useState(false)

  // Pas daljes kthehemi te faqja kryesore (faqja prezantuese)
  function handleLogout() {
    navigate('/')
    logout()
  }

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-brand">
          <Clock size={26} strokeWidth={2.2} />
          OnTime
        </Link>

        {/* Menuja shfaqet vetëm për përdoruesit e kyçur */}
        {user && (
          <nav className="flex flex-wrap gap-2">
            {[...baseLinks, ...(user.role === 'admin' ? [{ to: '/admin', label: 'Admin' }] : [])].map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  isActive
                    ? 'px-4 py-2.5 rounded-md text-sm font-semibold bg-brand-light text-brand'
                    : 'px-4 py-2.5 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100'
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}

        {user ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted">
              Përshëndetje, <span className="font-semibold text-ink">{user.name}</span>
            </span>
            <button
              type="button"
              onClick={() => setConfirmLogout(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md text-sm font-semibold border border-gray-300 text-ink hover:bg-gray-50 cursor-pointer"
            >
              <LogOut size={16} />
              Dil
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <NavLink
              to="/kycu"
              className={({ isActive }) =>
                `px-4 py-3 rounded-md text-sm font-semibold text-brand ${isActive ? 'bg-brand-light' : 'hover:bg-brand-light'}`
              }
            >
              Kyçu
            </NavLink>
            <NavLink
              to="/regjistrohu"
              className={({ isActive }) =>
                `px-4 py-2.5 rounded-md text-sm font-semibold border border-brand text-brand ${isActive ? 'bg-brand-light' : 'hover:bg-brand-light'}`
              }
            >
              Regjistrohu
            </NavLink>
          </div>
        )}
      </div>

      {confirmLogout && (
        <ConfirmDialog
          title="Dil nga llogaria"
          message="A je i sigurt që don me dalë nga llogaria jote?"
          confirmLabel="Po, dil"
          tone="primary"
          onConfirm={handleLogout}
          onClose={() => setConfirmLogout(false)}
        />
      )}
    </header>
  )
}

export default Header
