import { WAIVER_TYPE, WAIVER_TYPE_LABELS } from '../../data/constants'
import { formatCurrencyEUR } from '../../lib/format'
import { calculateReportTotals } from '../../lib/calculations'

export default function WaiverSection({ report, editable, onChange }) {
  const totals = calculateReportTotals(report)
  const waiver = report.waiver || { type: WAIVER_TYPE.NONE, amount: 0 }

  function handleTypeChange(type) {
    onChange({ type, amount: type === WAIVER_TYPE.PARTIAL ? waiver.amount : 0 })
  }

  function handleAmountChange(amount) {
    onChange({ type: WAIVER_TYPE.PARTIAL, amount })
  }

  return (
    <div className="card">
      <h3>Verzicht auf Auszahlung</h3>
      <p className="helper-text">
        Du kannst auf die Auszahlung ganz oder teilweise verzichten und erhältst dafür eine
        Spendenquittung über den verzichteten Betrag.
      </p>

      {editable ? (
        <div>
          {Object.values(WAIVER_TYPE).map((type) => (
            <div className="radio-option" key={type}>
              <input
                type="radio"
                id={`waiver-${type}`}
                name="waiver-type"
                checked={waiver.type === type}
                onChange={() => handleTypeChange(type)}
              />
              <label htmlFor={`waiver-${type}`} style={{ margin: 0, color: 'var(--color-text)' }}>
                {WAIVER_TYPE_LABELS[type]}
              </label>
            </div>
          ))}
          {waiver.type === WAIVER_TYPE.PARTIAL && (
            <div className="field" style={{ maxWidth: 240, marginTop: 'var(--space-3)' }}>
              <label htmlFor="waiver-amount">Zu spendender Betrag (€)</label>
              <input
                id="waiver-amount"
                type="number"
                min="0"
                max={totals.total}
                step="0.01"
                value={waiver.amount}
                onChange={(e) => handleAmountChange(Number(e.target.value))}
              />
            </div>
          )}
        </div>
      ) : (
        <p>
          <strong>{WAIVER_TYPE_LABELS[waiver.type]}</strong>
        </p>
      )}

      <div className="field-row" style={{ marginTop: 'var(--space-4)' }}>
        <div className="summary-tile">
          <div className="summary-tile-value">{formatCurrencyEUR(totals.payoutAmount)}</div>
          <div className="summary-tile-label">Auszahlungsbetrag</div>
        </div>
        <div className="summary-tile">
          <div className="summary-tile-value">{formatCurrencyEUR(totals.donationAmount)}</div>
          <div className="summary-tile-label">Spendenbetrag (Spendenquittung)</div>
        </div>
      </div>
    </div>
  )
}
