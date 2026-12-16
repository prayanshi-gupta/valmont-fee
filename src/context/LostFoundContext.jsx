import { createContext, useContext, useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage, generateReference } from '../utils/storage.js'

const LostFoundContext = createContext(null)

/**
 * LostFoundProvider — the single source of truth for every Lost & Found
 * report. Customers create and read their own reports; Admin reads and
 * updates every report. Because both portals need the same records,
 * this lives in Context rather than separate page-level state.
 *
 * Status flow:
 * Submitted → Under Review → Additional Information Required
 *   → Approved → Ready for Collection → Completed
 *   (or Approved → Completed directly, when mall staff arrange delivery)
 * A report can also be Rejected at the review stage.
 *
 * This whole flow is admin-driven: the customer submits a report and is
 * contacted directly by mall management with any updates. There is no
 * customer-facing status tracker in this version, so every status
 * change below is triggered from the Admin Lost & Found page.
 *
 * Note: uploaded "evidence" is kept as a filename only for this demo —
 * we never store the actual file/Base64 in localStorage (per the
 * project's own privacy rules), only its name, so it's visible in the
 * UI during the session but not persisted across refreshes.
 */
export function LostFoundProvider({ children }) {
  const [reports, setReports] = useState(() => loadFromStorage('valmont_lost_found', []))

  useEffect(() => saveToStorage('valmont_lost_found', reports), [reports])

  // Simulated async submission — returns a promise so the report form
  // can show a real loading/success/error sequence.
  function submitReport(data) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const reference = generateReference('LF')
        const newReport = {
          id: reference,
          reference,
          status: 'Submitted',
          submittedAt: new Date().toISOString(),
          history: [{ status: 'Submitted', at: new Date().toISOString(), note: 'Report received by Valmont Galleria.' }],
          ...data,
        }
        setReports((prev) => [newReport, ...prev])
        resolve(newReport)
      }, 700)
    })
  }

  function updateReport(id, changes, historyNote) {
    setReports((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r
        const updated = { ...r, ...changes }
        if (historyNote) {
          updated.history = [
            ...r.history,
            { status: changes.status || r.status, at: new Date().toISOString(), note: historyNote },
          ]
        }
        return updated
      })
    )
  }

  function requestMoreInfo(id, note) {
    updateReport(id, { status: 'Additional Information Required' }, note || 'Mall management needs more information to verify this report.')
  }

  function approveReport(id, note) {
    updateReport(id, { status: 'Approved' }, note || 'Report approved — a matching item has been located.')
  }

  function rejectReport(id, reason) {
    updateReport(id, { status: 'Rejected', rejectionReason: reason }, `Rejected: ${reason}`)
  }

  function markReadyForCollection(id) {
    updateReport(id, { status: 'Ready for Collection' }, 'Item is ready for collection at the Ground Floor help desk.')
  }

  // Admin-arranged delivery — no customer address form in this version;
  // mall staff coordinate delivery directly with the customer and record
  // it as completed here.
  function markDelivered(id) {
    updateReport(id, { status: 'Completed' }, 'Item delivered to the owner by mall staff.')
  }

  function completeCase(id) {
    updateReport(id, { status: 'Completed' }, 'Case closed — item handed over to the owner.')
  }

  function getReportsByEmail(email) {
    return reports.filter((r) => r.email?.toLowerCase() === email?.toLowerCase())
  }

  return (
    <LostFoundContext.Provider
      value={{
        reports,
        submitReport,
        requestMoreInfo,
        approveReport,
        rejectReport,
        markReadyForCollection,
        markDelivered,
        completeCase,
        getReportsByEmail,
      }}
    >
      {children}
    </LostFoundContext.Provider>
  )
}

export function useLostFound() {
  const ctx = useContext(LostFoundContext)
  if (!ctx) throw new Error('useLostFound must be used within LostFoundProvider')
  return ctx
}
