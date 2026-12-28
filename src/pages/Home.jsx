import { useAuth } from '../context/authContext'
import Dashboard from './Dashboard'
import Landing from './Landing'

// Adresa "/": i kyçuri sheh Ballinën, vizitori sheh faqen prezantuese
function Home() {
  const { user } = useAuth()
  return user ? <Dashboard /> : <Landing />
}

export default Home
