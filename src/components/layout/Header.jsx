import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Clock, LogOut, Menu, Settings, Sparkles, X } from 'lucide-react'
import { useAuth } from '../../context/authContext'
import { TIERS } from '../../utils/subscription'
import ConfirmDialog from '../ui/ConfirmDialog'
import SearchTrigger from '../search/SearchTrigger'

const baseLinks = [
  { to: '/', label: 'Ballina' },
  { to: '/dokumentet', label: 'Dokumentet' },
  { to: '/faturat', label: 'Faturat' },
  { to: '/kalendari', label: 'Kalendari' },
]

const tierBadgeStyles = {
  max: 'bg-brand-light text-brand',
  pro: 'bg-brand-light text-brand',
  free: 'bg-page text-muted',
}

// Navbar me hamburger në mobile (Prompt 06 — "Use a proper hamburger navigation on mobile")
function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [confirmLogout, setConfirmLogout] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  function handleLogout() {
    navigate('/')
    logout()
  }

  const tier = user ? TIERS[user.tier] : null
  const canUpgrade = user && user.tier !== 'max'
  const links = user ? [...baseLinks, ...(user.role === 'admin' ? [{ to: '/admin', label: 'Admin' }] : [])] : []

  return (
    <header className="bg-surface border-b border-border">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-brand font-display">
          <Clock size={24} strokeWidth={2.2} />
          OnTime
        </Link>

        {/* Menuja desktop (md+) */}
        {user && (
          <nav className="hidden md:flex gap-1" aria-label="Menuja kryesore">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  isActive
                    ? 'px-3.5 py-2 rounded-md text-sm font-semibold bg-brand-light text-brand'
                    : 'px-3.5 py-2 rounded-md text-sm font-medium text-ink-soft hover:bg-page hover:text-ink'
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}

        {/* Veprimet në desktop */}
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <div className="hidden sm:flex items-center gap-2">
                <SearchTrigger />
                {canUpgrade ? (
                  <Link
                    to="/oferta"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-semibold bg-brand text-white hover:opacity-90 cursor-pointer"
                  >
                    <Sparkles size={15} />
                    Përmirëso
                  </Link>
                ) : (
                  <Link
                    to="/oferta"
                    className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-ink-soft hover:bg-page"
                  >
                    <Sparkles size={15} />
                    Plani
                  </Link>
                )}

                <Link
                  to="/oferta"
                  className="hidden md:flex items-center gap-2 px-2 py-1 rounded-md hover:bg-page cursor-pointer"
                >
                  <span className="text-sm font-semibold">{user.name.split(' ')[0]}</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tierBadgeStyles[tier.key]}`}>
                    {tier.name.replace('OnTime ', '')}
                  </span>
                </Link>

                <Link
                  to="/cilesimet"
                  aria-label="Cilësimet"
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold border border-border text-ink-soft hover:bg-page cursor-pointer"
                >
                  <Settings size={16} />
                </Link>

                <button
                  type="button"
                  onClick={() => setConfirmLogout(true)}
                  aria-label="Dil"
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold border border-border text-ink hover:bg-page cursor-pointer"
                >
                  <LogOut size={16} />
                  <span className="hidden lg:inline">Dil</span>
                </button>
              </div>

              {/* Hamburger (mobile) */}
              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? 'Mbyll menunë' : 'Hap menunë'}
                aria-expanded={mobileOpen}
                className="md:hidden size-10 grid place-items-center rounded-md border border-border hover:bg-page cursor-pointer"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink
                to="/kycu"
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-md text-sm font-semibold text-brand ${isActive ? 'bg-brand-light' : 'hover:bg-brand-light'}`
                }
              >
                Kyçu
              </NavLink>
              <NavLink
                to="/regjistrohu"
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-md text-sm font-semibold border border-brand text-brand ${isActive ? 'bg-brand-light' : 'hover:bg-brand-light'}`
                }
              >
                Regjistrohu
              </NavLink>
            </div>
          )}
        </div>
      </div>

      {/* Menuja në mobile */}
      {user && mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1" aria-label="Menuja mobile">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? 'px-3 py-2.5 rounded-md text-base font-semibold bg-brand-light text-brand'
                    : 'px-3 py-2.5 rounded-md text-base font-medium text-ink hover:bg-page'
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2 border-t border-border pt-2 flex flex-col gap-1">
              <Link
                to="/cilesimet"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-md text-base font-medium hover:bg-page"
              >
                <Settings size={16} />
                Cilësimet
              </Link>
              <Link
                to="/oferta"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-md text-base font-medium hover:bg-page"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles size={16} />
                  Plani
                </span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tierBadgeStyles[tier.key]}`}>
                  {tier.name.replace('OnTime ', '')}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => { setMobileOpen(false); setConfirmLogout(true) }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-md text-base font-medium hover:bg-page text-left cursor-pointer"
              >
                <LogOut size={16} />
                Dil
              </button>
            </div>
          </nav>
        </div>
      )}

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
