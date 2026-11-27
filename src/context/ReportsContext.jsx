import { createContext, useContext, useEffect, useState } from 'react'
import { readJSON, writeJSON } from '../lib/storage'
import { newId } from '../lib/id'
import { createSeedReports } from '../data/seed'
import { REPORT_STATUS } from '../data/constants'

const REPORTS_KEY = 'ct_reports'
const SEEDED_KEY = 'ct_seeded'
const ReportsContext = createContext(null)

function loadInitialReports() {
  const alreadySeeded = readJSON(SEEDED_KEY, false)
  const stored = readJSON(REPORTS_KEY, null)
  if (stored) return stored
  if (!alreadySeeded) {
    const seeded = createSeedReports()
    writeJSON(REPORTS_KEY, seeded)
    writeJSON(SEEDED_KEY, true)
    return seeded
  }
  return []
}

function nowISO() {
  return new Date().toISOString()
}

export function ReportsProvider({ children }) {
  const [reports, setReports] = useState(loadInitialReports)

  useEffect(() => {
    writeJSON(REPORTS_KEY, reports)
  }, [reports])

  function getReport(id) {
    return reports.find((r) => r.id === id)
  }

  function createReport() {
    const report = {
      id: newId(),
      status: REPORT_STATUS.ENTWURF,
      createdAt: nowISO(),
      updatedAt: nowISO(),
      submittedAt: null,
      statusHistory: [{ status: REPORT_STATUS.ENTWURF, timestamp: nowISO(), note: 'Abrechnung angelegt' }],
      waiver: { type: 'NONE', amount: 0 },
      lineItems: [],
    }
    setReports((prev) => [report, ...prev])
    return report
  }

  function updateReport(id, patch) {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...patch, updatedAt: nowISO() } : r))
    )
  }

  function deleteReport(id) {
    setReports((prev) => prev.filter((r) => r.id !== id))
  }

  function addStatusHistory(id, status, note) {
    setReports((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              updatedAt: nowISO(),
              submittedAt: status === REPORT_STATUS.EINGEREICHT ? nowISO() : r.submittedAt,
              statusHistory: [...r.statusHistory, { status, timestamp: nowISO(), note: note || '' }],
            }
          : r
      )
    )
  }

  function addLineItem(reportId, lineItem) {
    const item = { ...lineItem, id: newId(), createdAt: nowISO() }
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId ? { ...r, lineItems: [...r.lineItems, item], updatedAt: nowISO() } : r
      )
    )
  }

  function updateLineItem(reportId, lineItemId, patch) {
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? {
              ...r,
              updatedAt: nowISO(),
              lineItems: r.lineItems.map((li) => (li.id === lineItemId ? { ...li, ...patch } : li)),
            }
          : r
      )
    )
  }

  function deleteLineItem(reportId, lineItemId) {
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? { ...r, updatedAt: nowISO(), lineItems: r.lineItems.filter((li) => li.id !== lineItemId) }
          : r
      )
    )
  }

  function setWaiver(reportId, waiver) {
    setReports((prev) => prev.map((r) => (r.id === reportId ? { ...r, waiver, updatedAt: nowISO() } : r)))
  }

  return (
    <ReportsContext.Provider
      value={{
        reports,
        getReport,
        createReport,
        updateReport,
        deleteReport,
        addStatusHistory,
        addLineItem,
        updateLineItem,
        deleteLineItem,
        setWaiver,
      }}
    >
      {children}
    </ReportsContext.Provider>
  )
}

export function useReports() {
  const ctx = useContext(ReportsContext)
  if (!ctx) throw new Error('useReports must be used within ReportsProvider')
  return ctx
}
