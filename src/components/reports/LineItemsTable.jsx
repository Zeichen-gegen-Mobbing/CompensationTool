import {
  LINE_ITEM_LABELS,
  AUFWANDSENTSCHAEDIGUNG_TYPES,
  REISEKOSTEN_TYPES,
} from '../../data/constants'
import { calculateLineItemAmount, calculateReportTotals } from '../../lib/calculations'
import { describeLineItem } from '../../lib/describeLineItem'
import { formatCurrencyEUR } from '../../lib/format'

function Group({ title, items, subtotal, editable, onEdit, onDelete }) {
  if (!items.length) return null
  return (
    <div style={{ marginBottom: 'var(--space-5)' }}>
      <h3>{title}</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Art</th>
            <th>Details</th>
            <th className="amount-cell">Betrag</th>
            {editable && <th></th>}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{LINE_ITEM_LABELS[item.type]}</td>
              <td>{describeLineItem(item)}</td>
              <td className="amount-cell">{formatCurrencyEUR(calculateLineItemAmount(item))}</td>
              {editable && (
                <td>
                  <div className="btn-row">
                    <button className="btn" onClick={() => onEdit(item)}>
                      Bearbeiten
                    </button>
                    <button className="btn btn-danger" onClick={() => onDelete(item)}>
                      Löschen
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
          <tr className="subtotal-row">
            <td colSpan={editable ? 2 : 1}>Zwischensumme {title}</td>
            {!editable && <td></td>}
            <td className="amount-cell">{formatCurrencyEUR(subtotal)}</td>
            {editable && <td></td>}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default function LineItemsTable({ report, editable, onEdit, onDelete }) {
  const totals = calculateReportTotals(report)
  const aufwandItems = report.lineItems.filter((i) => AUFWANDSENTSCHAEDIGUNG_TYPES.includes(i.type))
  const reiseItems = report.lineItems.filter((i) => REISEKOSTEN_TYPES.includes(i.type))

  if (!report.lineItems.length) {
    return <p className="helper-text">Noch keine Positionen hinzugefügt.</p>
  }

  return (
    <div>
      <Group
        title="Aufwandsentschädigung"
        items={aufwandItems}
        subtotal={totals.aufwandsentschaedigung}
        editable={editable}
        onEdit={onEdit}
        onDelete={onDelete}
      />
      <Group
        title="Reisekosten"
        items={reiseItems}
        subtotal={totals.reisekosten}
        editable={editable}
        onEdit={onEdit}
        onDelete={onDelete}
      />
      <div className="card" style={{ background: 'var(--color-bg)' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 700,
            fontSize: '1.1rem',
          }}
        >
          <span>Gesamtsumme</span>
          <span>{formatCurrencyEUR(totals.total)}</span>
        </div>
      </div>
    </div>
  )
}
