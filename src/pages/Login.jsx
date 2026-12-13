import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/auth/AuthCard'
import LoginForm from '../components/auth/LoginForm'

function Login() {
  const navigate = useNavigate()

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
