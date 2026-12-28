import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import AuthCard from '../components/auth/AuthCard'
import LoginForm from '../components/auth/LoginForm'

function Login() {
  const navigate = useNavigate()
  const { user } = useAuth()

  // Nëse je i kyçur, s'ka nevojë me pa këtë faqe
  if (user) return <Navigate to="/" replace />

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
      <LoginForm onSuccess={() => navigate('/')} />
    </AuthCard>
  )
}

export default Login
