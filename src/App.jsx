import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Documents from './pages/Documents'
import Bills from './pages/Bills'
import Calendar from './pages/Calendar'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="dokumentet" element={<Documents />} />
        <Route path="faturat" element={<Bills />} />
        <Route path="kalendari" element={<Calendar />} />
      </Route>
    </Routes>
  )
}

export default App