import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import logoBildmarke from '../assets/logo-bildmarke.png'

export default function LoginPage() {
  const { isLoggedIn, login } = useAuth()
  const navigate = useNavigate()

  if (isLoggedIn) {
    return <Navigate to="/" replace />
  }

  function handleLogin() {
    login()
    navigate('/')
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <img className="login-logo" src={logoBildmarke} alt="Zeichen gegen Mobbing e. V." />
        <p className="helper-text">
          Abrechnung von Reisekosten und Aufwandsentschädigung für Workshops, Präventionsmaßnahmen,
          Seminare und Interventionen.
        </p>
        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleLogin}>
          Anmelden
        </button>
      </div>
    </div>
  )
}
