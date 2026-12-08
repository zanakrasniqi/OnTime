import { Outlet } from 'react-router-dom'
import Header from './Header'

function Layout() {
  return (
    <div className="min-h-screen bg-page text-ink">
      <Header />
      <main className="max-w-6xl mx-auto p-8">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout