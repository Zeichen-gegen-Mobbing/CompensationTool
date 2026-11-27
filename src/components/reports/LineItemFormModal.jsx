import { useState } from 'react'
import {
  LINE_ITEM_TYPE,
  LINE_ITEM_LABELS,
  AUFWANDSENTSCHAEDIGUNG_TYPES,
  REISEKOSTEN_TYPES,
  DAY_TYPE,
  DAY_TYPE_LABELS,
} from '../../data/constants'
import { calculateLineItemAmount } from '../../lib/calculations'
import { formatCurrencyEUR } from '../../lib/format'
import { estimateKm } from '../../lib/estimateDistance'
import { useProfile } from '../../context/ProfileContext'

const EMPTY_FIELDS = {
  date: '',
  from: '',
  to: '',
  km: '',
  amount: '',
  ticketFileName: '',
  dayType: DAY_TYPE.VOLLER_TAG,
  location: '',
  school: '',
  class: '',
  schoolYear: '2025/2026',
  parentsEvening: false,
  institution: '',
  minutes: '',
  schoolOrInstitution: '',
  interventionCount: '',
}

export default function LineItemFormModal({ initialItem, onSave, onClose }) {
  const { profile } = useProfile()
  const [type, setType] = useState(initialItem?.type || LINE_ITEM_TYPE.WORKSHOP)
  const [fields, setFields] = useState({ ...EMPTY_FIELDS, ...(initialItem || {}) })
  const [kmOverridden, setKmOverridden] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function setField(key, value) {
    setFields((prev) => ({ ...prev, [key]: value }))
  }

  function handleRouteChange(key, value) {
    setFields((prev) => {
      const next = { ...prev, [key]: value }
      if (!kmOverridden) {
        const estimated = estimateKm(next.from, next.to)
        next.km = estimated ?? ''
      }
      return next
    })
  }

  function handleKmChange(value) {
    setKmOverridden(true)
    setField('km', value)
  }

  function handleRecalculateKm() {
    setKmOverridden(false)
    setField('km', estimateKm(fields.from, fields.to) ?? '')
  }

  function handleTicketUpload(e) {
    const file = e.target.files?.[0]
    setField('ticketFileName', file ? file.name : '')
  }

  const previewItem = { type, ...fields, role: profile.role }
  const previewAmount = calculateLineItemAmount(previewItem)

  function handleSubmit(e) {
    e.preventDefault()
    if (type === LINE_ITEM_TYPE.FAHRTKOSTEN_OEPNV && !fields.ticketFileName) {
      setSubmitError('Bitte die Fahrkarte/das Ticket als Beleg hochladen.')
      return
    }
    setSubmitError('')
    onSave({ type, ...fields, role: profile.role })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{initialItem ? 'Position bearbeiten' : 'Position hinzufügen'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="line-item-type">Art der Position</label>
            <select id="line-item-type" value={type} onChange={(e) => setType(e.target.value)}>
              <optgroup label="Aufwandsentschädigung">
                {AUFWANDSENTSCHAEDIGUNG_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {LINE_ITEM_LABELS[t]}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Reisekosten">
                {REISEKOSTEN_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {LINE_ITEM_LABELS[t]}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          {type === LINE_ITEM_TYPE.FAHRTKOSTEN_PKW && (
            <>
              <div className="field">
                <label htmlFor="date">Datum</label>
                <input
                  id="date"
                  type="date"
                  value={fields.date}
                  onChange={(e) => setField('date', e.target.value)}
                  required
                />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="from">Von</label>
                  <input
                    id="from"
                    type="text"
                    value={fields.from}
                    onChange={(e) => handleRouteChange('from', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="to">Nach</label>
                  <input
                    id="to"
                    type="text"
                    value={fields.to}
                    onChange={(e) => handleRouteChange('to', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="km">Kilometer (automatisch berechnet, kann überschrieben werden)</label>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <input
                    id="km"
                    type="number"
                    min="0"
                    step="1"
                    value={fields.km}
                    onChange={(e) => handleKmChange(e.target.value)}
                    required
                  />
                  <button type="button" className="btn" onClick={handleRecalculateKm}>
                    Neu berechnen
                  </button>
                </div>
              </div>
            </>
          )}

          {type === LINE_ITEM_TYPE.FAHRTKOSTEN_OEPNV && (
            <>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="date">Datum</label>
                  <input
                    id="date"
                    type="date"
                    value={fields.date}
                    onChange={(e) => setField('date', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="amount">Betrag (laut Ticket, €)</label>
                  <input
                    id="amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={fields.amount}
                    onChange={(e) => setField('amount', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="from">Von</label>
                  <input
                    id="from"
                    type="text"
                    value={fields.from}
                    onChange={(e) => handleRouteChange('from', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="to">Nach</label>
                  <input
                    id="to"
                    type="text"
                    value={fields.to}
                    onChange={(e) => handleRouteChange('to', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="km">Kilometer (automatisch berechnet, nur für Statistik)</label>
                <input id="km" type="number" value={fields.km} disabled />
              </div>
              <div className="field">
                <label htmlFor="ticket">Fahrkarte/Ticket hochladen</label>
                <input id="ticket" type="file" onChange={handleTicketUpload} />
                {fields.ticketFileName && (
                  <p className="helper-text" style={{ marginTop: 'var(--space-1)' }}>
                    Hochgeladen: {fields.ticketFileName}
                  </p>
                )}
              </div>
            </>
          )}

          {type === LINE_ITEM_TYPE.VERPFLEGUNG && (
            <div className="field-row">
              <div className="field">
                <label htmlFor="date">Datum</label>
                <input
                  id="date"
                  type="date"
                  value={fields.date}
                  onChange={(e) => setField('date', e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="dayType">Tagestyp</label>
                <select id="dayType" value={fields.dayType} onChange={(e) => setField('dayType', e.target.value)}>
                  {Object.entries(DAY_TYPE_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {type === LINE_ITEM_TYPE.WORKSHOP && (
            <>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="school">Name der Schule</label>
                  <input
                    id="school"
                    type="text"
                    value={fields.school}
                    onChange={(e) => setField('school', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="class">Klasse</label>
                  <input
                    id="class"
                    type="text"
                    value={fields.class}
                    onChange={(e) => setField('class', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="location">Ort</label>
                  <input
                    id="location"
                    type="text"
                    value={fields.location}
                    onChange={(e) => setField('location', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="date">Datum</label>
                  <input
                    id="date"
                    type="date"
                    value={fields.date}
                    onChange={(e) => setField('date', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="schoolYear">Schuljahr</label>
                <input
                  id="schoolYear"
                  type="text"
                  placeholder="2025/2026"
                  value={fields.schoolYear}
                  onChange={(e) => setField('schoolYear', e.target.value)}
                  required
                />
              </div>
              <div className="checkbox-field">
                <input
                  id="parentsEvening"
                  type="checkbox"
                  checked={fields.parentsEvening}
                  onChange={(e) => setField('parentsEvening', e.target.checked)}
                />
                <label htmlFor="parentsEvening">Zusätzlich fand ein Elternabend statt</label>
              </div>
            </>
          )}

          {type === LINE_ITEM_TYPE.PRAEVENTION && (
            <>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="location">Ort</label>
                  <input
                    id="location"
                    type="text"
                    value={fields.location}
                    onChange={(e) => setField('location', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="institution">Einrichtung</label>
                  <input
                    id="institution"
                    type="text"
                    value={fields.institution}
                    onChange={(e) => setField('institution', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="date">Datum</label>
                  <input
                    id="date"
                    type="date"
                    value={fields.date}
                    onChange={(e) => setField('date', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="minutes">Minuten</label>
                  <input
                    id="minutes"
                    type="number"
                    min="0"
                    step="1"
                    value={fields.minutes}
                    onChange={(e) => setField('minutes', e.target.value)}
                    required
                  />
                </div>
              </div>
            </>
          )}

          {type === LINE_ITEM_TYPE.SEMINAR && (
            <>
              <div className="field">
                <label htmlFor="schoolOrInstitution">Schule/Einrichtung</label>
                <input
                  id="schoolOrInstitution"
                  type="text"
                  value={fields.schoolOrInstitution}
                  onChange={(e) => setField('schoolOrInstitution', e.target.value)}
                  required
                />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="date">Datum</label>
                  <input
                    id="date"
                    type="date"
                    value={fields.date}
                    onChange={(e) => setField('date', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="minutes">Minuten</label>
                  <input
                    id="minutes"
                    type="number"
                    min="0"
                    step="1"
                    value={fields.minutes}
                    onChange={(e) => setField('minutes', e.target.value)}
                    required
                  />
                </div>
              </div>
            </>
          )}

          {type === LINE_ITEM_TYPE.INTERVENTION && (
            <>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="school">Schule</label>
                  <input
                    id="school"
                    type="text"
                    value={fields.school}
                    onChange={(e) => setField('school', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="class">Klasse</label>
                  <input
                    id="class"
                    type="text"
                    value={fields.class}
                    onChange={(e) => setField('class', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="location">Ort</label>
                  <input
                    id="location"
                    type="text"
                    value={fields.location}
                    onChange={(e) => setField('location', e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="schoolYear">Schuljahr</label>
                  <input
                    id="schoolYear"
                    type="text"
                    placeholder="2025/2026"
                    value={fields.schoolYear}
                    onChange={(e) => setField('schoolYear', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="interventionCount">Anzahl der Interventionen</label>
                <input
                  id="interventionCount"
                  type="number"
                  min="0"
                  step="1"
                  value={fields.interventionCount}
                  onChange={(e) => setField('interventionCount', e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <div className="card" style={{ background: 'var(--color-bg)', margin: '0 0 var(--space-4) 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
              <span>Berechneter Betrag</span>
              <span>{formatCurrencyEUR(previewAmount)}</span>
            </div>
          </div>

          {submitError && (
            <p className="helper-text" style={{ color: 'var(--color-danger)', marginTop: `calc(-1 * var(--space-2))` }}>
              {submitError}
            </p>
          )}

          <div className="btn-row">
            <button type="submit" className="btn btn-primary">
              Speichern
            </button>
            <button type="button" className="btn" onClick={onClose}>
              Abbrechen
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
