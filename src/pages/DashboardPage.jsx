import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReports } from '../context/ReportsContext'
import { REPORT_STATUS, REPORT_STATUS_LABELS } from '../data/constants'
import { calculateReportTotals } from '../lib/calculations'
import { formatCurrencyEUR } from '../lib/format'
import ReportCard from '../components/reports/ReportCard'
import EmptyState from '../components/common/EmptyState'

export default function DashboardPage() {
  const { reports, createReport } = useReports()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('ALLE')

  function handleNewReport() {
    const report = createReport()
    navigate(`/reports/${report.id}`)
  }

  const { offen, ausgezahltYtd, gespendetYtd } = useMemo(() => {
    const currentYear = new Date().getFullYear()
    let offenCount = 0
    let ausgezahlt = 0
    let gespendet = 0

    reports.forEach((r) => {
      const totals = calculateReportTotals(r)
      if (
        r.status === REPORT_STATUS.ENTWURF ||
        r.status === REPORT_STATUS.EINGEREICHT ||
        r.status === REPORT_STATUS.WEITERGELEITET_AN_VORSTAND
      ) {
        offenCount += 1
      }
      if (r.status === REPORT_STATUS.AUSGEZAHLT && new Date(r.updatedAt).getFullYear() === currentYear) {
        ausgezahlt += totals.payoutAmount
        gespendet += totals.donationAmount
      }
    })

    return { offen: offenCount, ausgezahltYtd: ausgezahlt, gespendetYtd: gespendet }
  }, [reports])

  const filtered = reports.filter((r) => filter === 'ALLE' || r.status === filter)
  const sorted = [...filtered].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))

  return (
    <div>
      <div className="section-heading">
        <h1>Übersicht</h1>
        <button className="btn btn-primary" onClick={handleNewReport}>
          Neue Abrechnung erstellen
        </button>
      </div>

      <div className="summary-tiles">
        <div className="summary-tile">
          <div className="summary-tile-value">{offen}</div>
          <div className="summary-tile-label">Offene Anträge</div>
        </div>
        <div className="summary-tile">
          <div className="summary-tile-value">{formatCurrencyEUR(ausgezahltYtd)}</div>
          <div className="summary-tile-label">Ausgezahlt (dieses Jahr)</div>
        </div>
        <div className="summary-tile">
          <div className="summary-tile-value">{formatCurrencyEUR(gespendetYtd)}</div>
          <div className="summary-tile-label">Gespendet (dieses Jahr)</div>
        </div>
      </div>

      <div className="field" style={{ maxWidth: 260 }}>
        <label htmlFor="status-filter">Nach Status filtern</label>
        <select id="status-filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="ALLE">Alle</option>
          {Object.values(REPORT_STATUS).map((status) => (
            <option key={status} value={status}>
              {REPORT_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          title="Keine Abrechnungen"
          message="Für diesen Filter gibt es noch keine Abrechnungen."
          action={
            <button className="btn btn-primary" onClick={handleNewReport}>
              Neue Abrechnung erstellen
            </button>
          }
        />
      ) : (
        sorted.map((report) => <ReportCard key={report.id} report={report} />)
      )}
    </div>
  )
}
