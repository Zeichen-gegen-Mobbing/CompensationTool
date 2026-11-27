import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useProfile } from '../../context/ProfileContext'
import { ROLE_LABELS } from '../../data/constants'

export default function Topbar() {
  const { logout } = useAuth()
  const { profile } = useProfile()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="topbar">
      <span className="topbar-user">{ROLE_LABELS[profile.role]}</span>
      <button className="btn" onClick={handleLogout}>
        Abmelden
      </button>
    </header>
  )
}
