import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthCard from '../components/auth/AuthCard'
import FormField from '../components/auth/FormField'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const newErrors = {}
    if (!email.includes('@')) newErrors.email = 'Shkruaj një email të vlefshëm.'
    if (!password) newErrors.password = 'Shkruaj fjalëkalimin.'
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
      title="Kyçu"
      subtitle="Mirë se u ktheve në OnTime."
      footer={
        <>
          Nuk ke llogari?{' '}
          <Link to="/regjistrohu" className="font-semibold text-brand hover:underline">Regjistrohu</Link>
        </>
      }
    >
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

        <button
          type="submit"
          className="mt-2 bg-brand text-white font-semibold px-5 py-3 rounded-md hover:opacity-90 cursor-pointer"
        >
          Kyçu
        </button>

        {submitted && (
          <p role="status" className="rounded-md bg-brand-light px-4 py-3 text-sm text-brand">
            Forma është në rregull. Kyçja e vërtetë do të funksionojë pasi ta lidhim app-in me databazë.
          </p>
        )}
      </form>
    </AuthCard>
  )
}

export default Login
