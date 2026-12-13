import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/auth/AuthCard'
import RegisterForm from '../components/auth/RegisterForm'

function Register() {
  const navigate = useNavigate()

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
      <RegisterForm onSuccess={() => navigate('/')} />
    </AuthCard>
  )
}

export default Register
