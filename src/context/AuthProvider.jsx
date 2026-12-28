import { useEffect, useState } from 'react'
import { AuthContext } from './authContext'
import { api } from '../api/client'
import { createSalt, hashPassword, normalizeEmail } from '../utils/authUtils'
import { AUTO_DOWNGRADE_THRESHOLD, nextLowerTier } from '../utils/subscription'
import AuthModal from '../components/auth/AuthModal'

const SESSION_KEY = 'ontime-session'

// Përdoruesi pa salt dhe hash: këto s'i duhen ndërfaqes
function publicUser(account) {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    role: account.role ?? 'user',
    tier: account.tier ?? 'max',
    creditsUsed: account.creditsUsed ?? 0,
    createdAt: account.createdAt,
  }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(() => Boolean(localStorage.getItem(SESSION_KEY)))
  const [pendingAction, setPendingAction] = useState(null)
  // Njofto përdoruesin kur u ul niveli (për TierDowngradeNotice)
  const [recentDowngrade, setRecentDowngrade] = useState(null)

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

      // Nëse nuk ka asnjë përdorues, i pari bëhet admin
      const allUsers = await api.get('/users')
      const role = allUsers.length === 0 ? 'admin' : 'user'

      const salt = createSalt()
      const passwordHash = await hashPassword(password, salt)
      const created = await api.post('/users', {
        name: name.trim(),
        email: cleanEmail,
        salt,
        passwordHash,
        role,
        tier: 'max',
        creditsUsed: 0,
        createdAt: new Date().toISOString(),
      })
      startSession(created)
      return { ok: true }
    } catch {
      return { ok: false, error: 'Serveri nuk po përgjigjet. Provo përsëri.' }
    }
  }

  async function login({ email, password }) {
    try {
      const [found] = await api.get(`/users?email=${encodeURIComponent(normalizeEmail(email))}`)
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

  // E ndryshon nivelin (upgrade ose downgrade) dhe i ruan te serveri
  async function changeTier(newTier) {
    if (!user) return { ok: false }
    try {
      const updated = await api.patch(`/users/${user.id}`, { tier: newTier, creditsUsed: 0 })
      setUser(publicUser(updated))
      return { ok: true }
    } catch {
      return { ok: false, error: 'Ndryshimi nuk u ruajt.' }
    }
  }

  // Ia shton X "dollarë" kredite përdoruesit për një veprim.
  // Nëse kalon pragun ($20), e ul nivelin një shkallë (si Claude që të ul Opus-in).
  async function trackSpending(amount) {
    if (!user) return { downgradedTo: null }
    const newTotal = user.creditsUsed + amount
    const lower = nextLowerTier(user.tier)
    const willDowngrade = newTotal >= AUTO_DOWNGRADE_THRESHOLD && lower !== null

    try {
      const patch = willDowngrade
        ? { tier: lower, creditsUsed: 0 }
        : { creditsUsed: newTotal }
      const updated = await api.patch(`/users/${user.id}`, patch)
      setUser(publicUser(updated))
      if (willDowngrade) setRecentDowngrade(lower)
      return { downgradedTo: willDowngrade ? lower : null }
    } catch {
      return { downgradedTo: null }
    }
  }

  const value = {
    user,
    authLoading,
    register,
    login,
    logout,
    requireAuth,
    changeTier,
    trackSpending,
    recentDowngrade,
    clearRecentDowngrade: () => setRecentDowngrade(null),
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
      {pendingAction && <AuthModal onClose={() => setPendingAction(null)} onSuccess={handleAuthSuccess} />}
    </AuthContext.Provider>
  )
}

export default AuthProvider
