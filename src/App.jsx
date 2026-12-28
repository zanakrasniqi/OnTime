import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import RequireUser from './components/auth/RequireUser'
import Home from './pages/Home'
import Documents from './pages/Documents'
import Bills from './pages/Bills'
import Calendar from './pages/Calendar'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Ballina për të kyçurit, faqja prezantuese për vizitorët */}
        <Route index element={<Home />} />

        {/* Vetëm për përdoruesit e kyçur */}
        <Route element={<RequireUser />}>
          <Route path="dokumentet" element={<Documents />} />
          <Route path="faturat" element={<Bills />} />
          <Route path="kalendari" element={<Calendar />} />
        </Route>

        <Route path="kycu" element={<Login />} />
        <Route path="regjistrohu" element={<Register />} />
      </Route>
    </Routes>
  )
}

export default App
