import { useEffect, useState } from 'react'
import { AuthContext } from './authContext'
import { createSalt, hashPassword, normalizeEmail } from '../utils/authUtils'
import AuthModal from '../components/auth/AuthModal'

const USERS_KEY = 'ontime-users'
const SESSION_KEY = 'ontime-session'

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) ?? []
  } catch {
    return []
  }
}

function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers)
  const [userId, setUserId] = useState(() => localStorage.getItem(SESSION_KEY))
  // Kur dikush pa llogari klikon "Shto", ruajmë çka deshi me bo, që me e bo pas kyçjes
  const [pendingAction, setPendingAction] = useState(null)

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (userId) localStorage.setItem(SESSION_KEY, userId)
    else localStorage.removeItem(SESSION_KEY)
  }, [userId])

  // Përdoruesi aktual, pa hash-in e fjalëkalimit
  const account = users.find((u) => u.id === userId)
  const user = account ? { id: account.id, name: account.name, email: account.email } : null

  async function register({ name, email, password }) {
    const cleanEmail = normalizeEmail(email)
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: 'Ky email është i regjistruar. Kyçu me të.' }
    }

    const salt = createSalt()
    const passwordHash = await hashPassword(password, salt)
    const newUser = { id: crypto.randomUUID(), name: name.trim(), email: cleanEmail, salt, passwordHash }

    setUsers((prev) => [...prev, newUser])
    setUserId(newUser.id)
    return { ok: true }
  }

  async function login({ email, password }) {
    const found = users.find((u) => u.email === normalizeEmail(email))
    // I njëjti mesazh për të dy rastet, që mos me zbulu cilat email-e ekzistojnë
    const wrong = { ok: false, error: 'Email ose fjalëkalim i gabuar.' }
    if (!found) return wrong

    const passwordHash = await hashPassword(password, found.salt)
    if (passwordHash !== found.passwordHash) return wrong

    setUserId(found.id)
    return { ok: true }
  }

  function logout() {
    setUserId(null)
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

  const value = { user, register, login, logout, requireAuth }

  return (
    <AuthContext.Provider value={value}>
      {children}
      {pendingAction && <AuthModal onClose={() => setPendingAction(null)} onSuccess={handleAuthSuccess} />}
    </AuthContext.Provider>
  )
}

export default AuthProvider
