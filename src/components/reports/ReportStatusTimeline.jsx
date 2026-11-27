import { REPORT_STATUS_LABELS } from '../../data/constants'
import { formatDateTimeDE } from '../../lib/format'

export default function ReportStatusTimeline({ statusHistory }) {
  if (!statusHistory?.length) return null

  return (
    <ul className="timeline">
      {statusHistory.map((entry, idx) => (
        <li key={idx}>
          <div>
            <strong>{REPORT_STATUS_LABELS[entry.status]}</strong>
          </div>
          <div className="timeline-note">{formatDateTimeDE(entry.timestamp)}</div>
          {entry.note && <div className="timeline-note">{entry.note}</div>}
        </li>
      ))}
    </ul>
  )
}
