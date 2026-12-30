import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import RequireUser from './components/auth/RequireUser'
import RequireAdmin from './components/auth/RequireAdmin'
import Home from './pages/Home'
import Documents from './pages/Documents'
import Renewal from './pages/Renewal'
import Bills from './pages/Bills'
import Calendar from './pages/Calendar'
import Login from './pages/Login'
import Register from './pages/Register'
import Subscription from './pages/Subscription'
import Settings from './pages/Settings'
import Admin from './pages/Admin'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Ballina për të kyçurit, faqja prezantuese për vizitorët */}
        <Route index element={<Home />} />

        {/* Vetëm për përdoruesit e kyçur */}
        <Route element={<RequireUser />}>
          <Route path="dokumentet" element={<Documents />} />
          <Route path="dokumentet/:id/pergatit" element={<Renewal />} />
          <Route path="faturat" element={<Bills />} />
          <Route path="kalendari" element={<Calendar />} />
          <Route path="oferta" element={<Subscription />} />
          <Route path="cilesimet" element={<Settings />} />
        </Route>

        <Route element={<RequireAdmin />}>
          <Route path="admin" element={<Admin />} />
        </Route>

        <Route path="kycu" element={<Login />} />
        <Route path="regjistrohu" element={<Register />} />
      </Route>
    </Routes>
  )
}

export default App
