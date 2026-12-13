import { useState } from 'react'
import Modal from '../ui/Modal'
import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'

const modes = [
  { key: 'login', label: 'Kyçu' },
  { key: 'register', label: 'Regjistrohu' },
]

// Del kur dikush pa llogari provon me shtu dokument ose faturë
function AuthModal({ onClose, onSuccess }) {
  const [mode, setMode] = useState('login')

  return (
    <Modal title={mode === 'login' ? 'Kyçu' : 'Regjistrohu'} onClose={onClose} size="sm">
      <p className="text-sm text-muted">Për me shtu dokumente ose fatura, duhet me u kyç.</p>

      <div role="group" aria-label="Kyçu ose regjistrohu" className="mt-4 flex gap-1 rounded-md border border-gray-200 bg-gray-50 p-1">
        {modes.map((option) => (
          <button
            key={option.key}
            type="button"
            aria-pressed={mode === option.key}
            onClick={() => setMode(option.key)}
            className={`flex-1 px-4 py-2 rounded text-sm font-semibold cursor-pointer ${
              mode === option.key ? 'bg-white text-brand shadow-sm' : 'text-gray-600 hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {mode === 'login' ? <LoginForm onSuccess={onSuccess} /> : <RegisterForm onSuccess={onSuccess} />}
      </div>
    </Modal>
  )
}

export default AuthModal
