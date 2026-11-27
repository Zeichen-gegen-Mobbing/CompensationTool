import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useReports } from '../context/ReportsContext'
import { REPORT_STATUS } from '../data/constants'
import LineItemsTable from '../components/reports/LineItemsTable'
import LineItemFormModal from '../components/reports/LineItemFormModal'
import WaiverSection from '../components/reports/WaiverSection'
import ReportStatusBadge from '../components/reports/ReportStatusBadge'
import ReportStatusTimeline from '../components/reports/ReportStatusTimeline'
import StatusSimulateControls from '../components/reports/StatusSimulateControls'
import ConfirmDialog from '../components/common/ConfirmDialog'
import { formatDateDE } from '../lib/format'

export default function ReportDetailPage() {
  const { reportId } = useParams()
  const navigate = useNavigate()
  const {
    getReport,
    addLineItem,
    updateLineItem,
    deleteLineItem,
    setWaiver,
    addStatusHistory,
    deleteReport,
  } = useReports()

  const report = getReport(reportId)

  const [showItemModal, setShowItemModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [deletingItem, setDeletingItem] = useState(null)
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false)
  const [showDeleteReportConfirm, setShowDeleteReportConfirm] = useState(false)

  if (!report) {
    return <Navigate to="/" replace />
  }

  const isEditable = report.status === REPORT_STATUS.ENTWURF

  function handleSaveItem(itemData) {
    if (editingItem) {
      updateLineItem(report.id, editingItem.id, itemData)
    } else {
      addLineItem(report.id, itemData)
    }
    setShowItemModal(false)
    setEditingItem(null)
  }

  function handleSubmitReport() {
    addStatusHistory(report.id, REPORT_STATUS.EINGEREICHT, 'Zur Prüfung eingereicht')
    setShowSubmitConfirm(false)
  }

  function handleDeleteReport() {
    deleteReport(report.id)
    navigate('/')
  }

  return (
    <div>
      <div className="section-heading">
        <h1>Abrechnung vom {formatDateDE(report.createdAt)}</h1>
        <ReportStatusBadge status={report.status} />
      </div>

      <div className="card">
        <div className="section-heading">
          <h2 style={{ marginBottom: 0 }}>Positionen</h2>
          {isEditable && (
            <button className="btn btn-primary" onClick={() => { setEditingItem(null); setShowItemModal(true) }}>
              Position hinzufügen
            </button>
          )}
        </div>
        <LineItemsTable
          report={report}
          editable={isEditable}
          onEdit={(item) => { setEditingItem(item); setShowItemModal(true) }}
          onDelete={(item) => setDeletingItem(item)}
        />
      </div>

      <WaiverSection
        report={report}
        editable={isEditable}
        onChange={(waiver) => setWaiver(report.id, waiver)}
      />

      {isEditable && (
        <div className="card">
          <h3>Aktionen</h3>
          <div className="btn-row">
            <button
              className="btn btn-primary"
              disabled={report.lineItems.length === 0}
              onClick={() => setShowSubmitConfirm(true)}
            >
              Einreichen
            </button>
            <button className="btn btn-danger" onClick={() => setShowDeleteReportConfirm(true)}>
              Abrechnung löschen
            </button>
          </div>
          {report.lineItems.length === 0 && (
            <p className="helper-text" style={{ marginTop: 'var(--space-3)' }}>
              Mindestens eine Position wird benötigt, bevor eingereicht werden kann.
            </p>
          )}
        </div>
      )}

      {!isEditable && report.status !== REPORT_STATUS.AUSGEZAHLT && report.status !== REPORT_STATUS.ABGELEHNT && (
        <StatusSimulateControls
          status={report.status}
          onAdvance={(nextStatus) => addStatusHistory(report.id, nextStatus)}
          onReject={() => addStatusHistory(report.id, REPORT_STATUS.ABGELEHNT, 'Antrag abgelehnt')}
        />
      )}

      <div className="card">
        <h3>Verlauf</h3>
        <ReportStatusTimeline statusHistory={report.statusHistory} />
      </div>

      {showItemModal && (
        <LineItemFormModal
          initialItem={editingItem}
          onSave={handleSaveItem}
          onClose={() => { setShowItemModal(false); setEditingItem(null) }}
        />
      )}

      {deletingItem && (
        <ConfirmDialog
          title="Position löschen"
          message="Soll diese Position wirklich gelöscht werden?"
          confirmLabel="Löschen"
          onConfirm={() => { deleteLineItem(report.id, deletingItem.id); setDeletingItem(null) }}
          onClose={() => setDeletingItem(null)}
        />
      )}

      {showSubmitConfirm && (
        <ConfirmDialog
          title="Abrechnung einreichen"
          message="Nach dem Einreichen können die Positionen nicht mehr bearbeitet werden. Fortfahren?"
          confirmLabel="Einreichen"
          onConfirm={handleSubmitReport}
          onClose={() => setShowSubmitConfirm(false)}
        />
      )}

      {showDeleteReportConfirm && (
        <ConfirmDialog
          title="Abrechnung löschen"
          message="Soll diese Abrechnung wirklich unwiderruflich gelöscht werden?"
          confirmLabel="Löschen"
          onConfirm={handleDeleteReport}
          onClose={() => setShowDeleteReportConfirm(false)}
        />
      )}
    </div>
  )
}
