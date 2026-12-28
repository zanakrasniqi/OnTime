import { useEffect, useState } from 'react'
import { AuthContext } from './authContext'
import { api } from '../api/client'
import { createSalt, hashPassword, normalizeEmail } from '../utils/authUtils'
import AuthModal from '../components/auth/AuthModal'

// Në localStorage mbajmë vetëm id-në e përdoruesit të kyçur (sesionin).
// Vetë përdoruesit ruhen te db.json, te "users".
const SESSION_KEY = 'ontime-session'

// Përdoruesi pa salt dhe hash: këto s'i duhen ndërfaqes
function publicUser(account) {
  return { id: account.id, name: account.name, email: account.email }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // A po e kontrollojmë ende sesionin e ruajtur? (që mos me shfaq faqen e gabuar për një moment)
  const [authLoading, setAuthLoading] = useState(() => Boolean(localStorage.getItem(SESSION_KEY)))
  // Kur dikush pa llogari klikon "Shto", ruajmë çka deshi me bo, që me e bo pas kyçjes
  const [pendingAction, setPendingAction] = useState(null)

  // Nëse ke qenë i kyçur më herët, e marrim përdoruesin nga serveri
  useEffect(() => {
    const savedId = localStorage.getItem(SESSION_KEY)
    if (!savedId) return
    api
      .get(`/users/${savedId}`)
      .then((account) => setUser(publicUser(account)))
      .catch(() => localStorage.removeItem(SESSION_KEY))
      .finally(() => setAuthLoading(false))
  }, [])

  function startSession(account) {
    localStorage.setItem(SESSION_KEY, account.id)
    setUser(publicUser(account))
  }

  async function register({ name, email, password }) {
    try {
      const cleanEmail = normalizeEmail(email)
      const existing = await api.get(`/users?email=${encodeURIComponent(cleanEmail)}`)
      if (existing.length > 0) {
        return { ok: false, error: 'Ky email është i regjistruar. Kyçu me të.' }
      }

      const salt = createSalt()
      const passwordHash = await hashPassword(password, salt)
      const created = await api.post('/users', { name: name.trim(), email: cleanEmail, salt, passwordHash })
      startSession(created)
      return { ok: true }
    } catch {
      return { ok: false, error: 'Serveri nuk po përgjigjet. Provo përsëri.' }
    }
  }

  async function login({ email, password }) {
    try {
      const [found] = await api.get(`/users?email=${encodeURIComponent(normalizeEmail(email))}`)
      // I njëjti mesazh për të dy rastet, që mos me zbulu cilat email-e ekzistojnë
      const wrong = { ok: false, error: 'Email ose fjalëkalim i gabuar.' }
      if (!found) return wrong

      const passwordHash = await hashPassword(password, found.salt)
      if (passwordHash !== found.passwordHash) return wrong

      startSession(found)
      return { ok: true }
    } catch {
      return { ok: false, error: 'Serveri nuk po përgjigjet. Provo përsëri.' }
    }
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  // E ekzekuton veprimin nëse je i kyçur; përndryshe hap dritaren e kyçjes
  function requireAuth(action) {
    if (user) {
      action()
      return
    }
    setPendingAction(() => action)
  }

  function handleAuthSuccess() {
    const action = pendingAction
    setPendingAction(null)
    action?.()
  }

  const value = { user, authLoading, register, login, logout, requireAuth }

  return (
    <AuthContext.Provider value={value}>
      {children}
      {pendingAction && <AuthModal onClose={() => setPendingAction(null)} onSuccess={handleAuthSuccess} />}
    </AuthContext.Provider>
  )
}

export default AuthProvider
