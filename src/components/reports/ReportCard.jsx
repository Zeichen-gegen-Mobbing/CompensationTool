import { Link } from 'react-router-dom'
import ReportStatusBadge from './ReportStatusBadge'
import { calculateReportTotals } from '../../lib/calculations'
import { formatCurrencyEUR, formatDateDE } from '../../lib/format'

export default function ReportCard({ report }) {
  const { total } = calculateReportTotals(report)

  return (
    <Link to={`/reports/${report.id}`} className="report-card">
      <div>
        <div className="report-card-title">Abrechnung vom {formatDateDE(report.createdAt)}</div>
        <div className="report-card-meta">
          {report.lineItems.length} {report.lineItems.length === 1 ? 'Position' : 'Positionen'}
        </div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div className="report-card-amount">{formatCurrencyEUR(total)}</div>
        <ReportStatusBadge status={report.status} />
      </div>
    </Link>
  )
}
