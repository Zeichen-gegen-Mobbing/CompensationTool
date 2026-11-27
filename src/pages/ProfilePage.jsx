import { useState } from 'react'
import { useProfile } from '../context/ProfileContext'
import { ROLE, ROLE_LABELS } from '../data/constants'

export default function ProfilePage() {
  const { profile, updateProfile } = useProfile()
  const [form, setForm] = useState(profile)
  const [saved, setSaved] = useState(false)

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setSaved(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
  }

  return (
    <div>
      <h1>Profil</h1>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="role">Rolle</label>
            <select id="role" value={form.role} onChange={(e) => setField('role', e.target.value)}>
              {Object.values(ROLE).map((role) => (
                <option key={role} value={role}>
                  {ROLE_LABELS[role]}
                </option>
              ))}
            </select>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="iban">IBAN</label>
              <input id="iban" type="text" value={form.iban} onChange={(e) => setField('iban', e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="bic">BIC</label>
              <input id="bic" type="text" value={form.bic} onChange={(e) => setField('bic', e.target.value)} required />
            </div>
          </div>
          <div className="btn-row">
            <button type="submit" className="btn btn-primary">
              Speichern
            </button>
            {saved && <span className="helper-text">Gespeichert.</span>}
          </div>
        </form>
      </div>
    </div>
  )
}
