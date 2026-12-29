import { Outlet } from 'react-router-dom'
import { useData } from '../../context/dataContext'
import { useAuth } from '../../context/authContext'
import Header from './Header'
import AddNewButton from './AddNewButton'
import ReminderBanner from './ReminderBanner'
import UpgradeBanner from '../subscription/UpgradeBanner'
import TierDowngradeNotice from '../subscription/TierDowngradeNotice'

function Layout() {
  const { loading, error } = useData()
  const { user, authLoading, recentDowngrade, clearRecentDowngrade } = useAuth()

  return (
    <div className="min-h-screen bg-page text-ink">
      <Header />
      {user && <UpgradeBanner />}
      {user && <ReminderBanner />}
      <main className="max-w-6xl mx-auto px-8 pt-8 pb-28">
        {user && error && (
          <p role="alert" className="mb-6 rounded-md border border-danger bg-danger-soft px-4 py-3 text-sm text-danger">
            {error}
          </p>
        )}
        {authLoading || (user && loading) ? (
          <p className="text-muted">Duke i ngarku të dhënat…</p>
        ) : (
          <Outlet />
        )}
      </main>
      {user && <AddNewButton />}
      {user && recentDowngrade && (
        <TierDowngradeNotice newTier={recentDowngrade} onClose={clearRecentDowngrade} />
      )}
    </div>
  )
}

export default Layout