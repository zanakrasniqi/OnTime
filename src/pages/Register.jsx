import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthCard from '../components/auth/AuthCard'
import FormField from '../components/auth/FormField'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const newErrors = {}
    if (!name.trim()) newErrors.name = 'Shkruaj emrin.'
    if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Shkruaj një email të vlefshëm.'
    if (password.length < 8) newErrors.password = 'Fjalëkalimi duhet të ketë të paktën 8 shkronja.'
    if (confirmPassword !== password) newErrors.confirmPassword = 'Fjalëkalimet nuk përputhen.'
    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    setSubmitted(Object.keys(newErrors).length === 0)
  }

  return (
    <AuthCard
      title="Regjistrohu"
      subtitle="Krijo llogari dhe mos harro më asnjë afat."
      footer={
        <>
          Ke llogari?{' '}
          <Link to="/kycu" className="font-semibold text-brand hover:underline">Kyçu</Link>
        </>
      }
    >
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

        <button
          type="submit"
          className="mt-2 bg-brand text-white font-semibold px-5 py-3 rounded-md hover:opacity-90 cursor-pointer"
        >
          Krijo llogarinë
        </button>

        {submitted && (
          <p role="status" className="rounded-md bg-brand-light px-4 py-3 text-sm text-brand">
            Forma është në rregull. Regjistrimi i vërtetë do të funksionojë pasi ta lidhim app-in me databazë.
          </p>
        )}
      </form>
    </AuthCard>
  )
}

export default Register
