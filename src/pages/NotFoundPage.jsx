import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="empty-state">
      <h2>Seite nicht gefunden</h2>
      <p>Die angeforderte Seite existiert nicht.</p>
      <Link className="btn btn-primary" to="/">
        Zur Übersicht
      </Link>
    </div>
  )
}
