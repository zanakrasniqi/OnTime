import { Outlet } from 'react-router-dom'
import Header from './Header'
import AddNewButton from './AddNewButton'
import ReminderBanner from './ReminderBanner'

function Layout() {
  return (
    <div className="min-h-screen bg-page text-ink">
      <Header />
      <ReminderBanner />
      <main className="max-w-6xl mx-auto px-8 pt-8 pb-28">
        <Outlet />
      </main>
      <AddNewButton />
    </div>
  )
}

export default Layout