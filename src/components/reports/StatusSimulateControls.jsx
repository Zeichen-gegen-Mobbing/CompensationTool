import { REPORT_STATUS } from '../../data/constants'

const NEXT_STATUS = {
  [REPORT_STATUS.EINGEREICHT]: REPORT_STATUS.WEITERGELEITET_AN_VORSTAND,
  [REPORT_STATUS.WEITERGELEITET_AN_VORSTAND]: REPORT_STATUS.AUSGEZAHLT,
}

const NEXT_LABEL = {
  [REPORT_STATUS.EINGEREICHT]: 'Simulieren: An Vorstand weiterleiten',
  [REPORT_STATUS.WEITERGELEITET_AN_VORSTAND]: 'Simulieren: Als ausgezahlt markieren',
}

export default function StatusSimulateControls({ status, onAdvance, onReject }) {
  const nextStatus = NEXT_STATUS[status]
  if (!nextStatus) return null

  return (
    <div className="card" style={{ background: 'var(--color-bg)' }}>
      <p className="helper-text" style={{ marginBottom: 'var(--space-3)' }}>
        Demo-Funktion: Da diese Anwendung nur die Perspektive der antragstellenden Person zeigt,
        kann der Status hier simuliert werden, um den weiteren Ablauf sichtbar zu machen.
      </p>
      <div className="btn-row">
        <button className="btn btn-primary" onClick={() => onAdvance(nextStatus)}>
          {NEXT_LABEL[status]}
        </button>
        <button className="btn btn-danger" onClick={() => onReject()}>
          Simulieren: Ablehnen
        </button>
      </div>
    </div>
  )
}
