import { useState } from 'react'
import { useAuth } from '../../context/authContext'
import FormField from './FormField'

function RegisterForm({ onSuccess }) {
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  function validate() {
    const newErrors = {}
    if (!name.trim()) newErrors.name = 'Shkruaj emrin.'
    if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Shkruaj një email të vlefshëm.'
    if (password.length < 8) newErrors.password = 'Fjalëkalimi duhet të ketë të paktën 8 shkronja.'
    if (confirmPassword !== password) newErrors.confirmPassword = 'Fjalëkalimet nuk përputhen.'
    return newErrors
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    setFormError('')
    if (Object.keys(newErrors).length > 0) return

    setLoading(true)
    const result = await register({ name, email, password })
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
        label="Emri"
        value={name}
        onChange={setName}
        error={errors.name}
        autoComplete="name"
        placeholder="p.sh. Zana"
      />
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
        autoComplete="new-password"
      />
      <FormField
        label="Përsërite fjalëkalimin"
        type="password"
        value={confirmPassword}
        onChange={setConfirmPassword}
        error={errors.confirmPassword}
        autoComplete="new-password"
      />

      {formError && (
        <p role="alert" className="rounded-md bg-danger-soft px-4 py-3 text-sm text-danger">{formError}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 bg-brand text-white font-semibold px-5 py-3 rounded-md hover:opacity-90 disabled:opacity-60 cursor-pointer"
      >
        {loading ? 'Duke u regjistru…' : 'Krijo llogarinë'}
      </button>
    </form>
  )
}

export default RegisterForm
