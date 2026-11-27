import { REPORT_STATUS_LABELS, REPORT_STATUS_COLORS } from '../../data/constants'

export default function ReportStatusBadge({ status }) {
  return (
    <span className={`badge badge-${REPORT_STATUS_COLORS[status]}`}>
      {REPORT_STATUS_LABELS[status]}
    </span>
  )
}
