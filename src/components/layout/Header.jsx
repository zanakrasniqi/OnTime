import { NavLink } from 'react-router-dom'
import { Clock } from 'lucide-react'

const links = [
  { to: '/', label: 'Ballina' },
  { to: '/dokumentet', label: 'Dokumentet' },
  { to: '/faturat', label: 'Faturat' },
  { to: '/kalendari', label: 'Kalendari' },
]

function Header() {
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

        <button className="bg-brand text-white text-sm font-semibold px-5 py-3 rounded-md hover:opacity-90 cursor-pointer">
          + Shto të ri
        </button>
      </div>
    </header>
  )
}

export default Header