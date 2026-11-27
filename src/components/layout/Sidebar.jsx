import { NavLink, useNavigate } from 'react-router-dom'
import logoSchriftmarke from '../../assets/logo-schriftmarke.png'
import { useReports } from '../../context/ReportsContext'

export default function Sidebar() {
  const { createReport } = useReports()
  const navigate = useNavigate()

  function handleNewReport() {
    const report = createReport()
    navigate(`/reports/${report.id}`)
  }

  return (
    <aside className="sidebar">
      <img
        className="sidebar-brand"
        src={logoSchriftmarke}
        alt="Zeichen gegen Mobbing e. V. – Gemeinsam stärker."
      />
      <nav className="sidebar-nav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          Übersicht
        </NavLink>
        <button type="button" className="sidebar-nav-button" onClick={handleNewReport}>
          Neue Abrechnung
        </button>
        <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')}>
          Profil
        </NavLink>
      </nav>
    </aside>
  )
}
