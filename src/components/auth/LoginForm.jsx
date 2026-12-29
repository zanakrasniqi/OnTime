import { useState } from 'react'
import { useAuth } from '../../context/authContext'
import FormField from './FormField'

function LoginForm({ onSuccess }) {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  function validate() {
    const newErrors = {}
    if (!email.includes('@')) newErrors.email = 'Shkruaj një email të vlefshëm.'
    if (!password) newErrors.password = 'Shkruaj fjalëkalimin.'
    return newErrors
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    setFormError('')
    if (Object.keys(newErrors).length > 0) return

    setLoading(true)
    const result = await login({ email, password })
    setLoading(false)

    if (!result.ok) {
      setFormError(result.error)
      return
    }
    onSuccess?.()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <FormField
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        error={errors.email}
        autoComplete="email"
        placeholder="emri@shembull.com"
      />
      <FormField
        label="Fjalëkalimi"
        type="password"
        value={password}
        onChange={setPassword}
        error={errors.password}
        autoComplete="current-password"
      />

      {formError && (
        <p role="alert" className="rounded-md bg-danger-soft px-4 py-3 text-sm text-danger">{formError}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 bg-brand text-white font-semibold px-5 py-3 rounded-md hover:opacity-90 disabled:opacity-60 cursor-pointer"
      >
        {loading ? 'Duke u kyçur…' : 'Kyçu'}
      </button>
    </form>
  )
}

export default LoginForm
