import { NavLink } from 'react-router-dom'
import { Clock, LogOut } from 'lucide-react'
import { useAuth } from '../../context/authContext'

const links = [
  { to: '/', label: 'Ballina' },
  { to: '/dokumentet', label: 'Dokumentet' },
  { to: '/faturat', label: 'Faturat' },
  { to: '/kalendari', label: 'Kalendari' },
]

function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xl font-bold text-brand">
          <Clock size={26} strokeWidth={2.2} />
          OnTime
        </div>

        <nav className="flex flex-wrap gap-2">
          {links.map((link) => (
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

        {user ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted">
              Përshëndetje, <span className="font-semibold text-ink">{user.name}</span>
            </span>
            <button
              type="button"
              onClick={logout}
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
    </header>
  )
}

export default Header
