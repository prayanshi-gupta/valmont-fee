import { createContext, useContext, useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage, generateReference } from '../utils/storage.js'

const TenantContext = createContext(null)

/**
 * TenantProvider — tenant (business) applications. Shared between the
 * public Business Application form and the Admin Applications review
 * page: an approval made in Admin must be visible wherever the
 * applicant checks their status, so this can't be local page state.
 */
export function TenantProvider({ children }) {
  const [applications, setApplications] = useState(() =>
    loadFromStorage('valmont_tenant_applications', [])
  )

  useEffect(() => saveToStorage('valmont_tenant_applications', applications), [applications])

  function submitApplication(data) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const reference = generateReference('TA')
        const newApplication = {
          id: reference,
          reference,
          status: 'Submitted',
          submittedAt: new Date().toISOString(),
          notes: [],
          ...data,
        }
        setApplications((prev) => [newApplication, ...prev])
        resolve(newApplication)
      }, 700)
    })
  }

  function updateStatus(id, status, note) {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status, notes: note ? [...a.notes, { at: new Date().toISOString(), note }] : a.notes }
          : a
      )
    )
  }

  function approveApplication(id) {
    updateStatus(id, 'Approved', 'Application approved by mall management.')
  }

  function rejectApplication(id, reason) {
    updateStatus(id, 'Rejected', `Rejected: ${reason}`)
  }

  function requestMoreInfo(id, note) {
    updateStatus(id, 'Additional Information Required', note || 'Please provide additional details.')
  }

  function getApplicationByReference(reference) {
    return applications.find((a) => a.reference.toLowerCase() === reference?.toLowerCase())
  }

  function getApplicationsByEmail(email) {
    return applications.filter((a) => a.businessEmail?.toLowerCase() === email?.toLowerCase())
  }

  return (
    <TenantContext.Provider
      value={{
        applications,
        submitApplication,
        approveApplication,
        rejectApplication,
        requestMoreInfo,
        getApplicationByReference,
        getApplicationsByEmail,
      }}
    >
      {children}
    </TenantContext.Provider>
  )
}

export function useTenantApplications() {
  const ctx = useContext(TenantContext)
  if (!ctx) throw new Error('useTenantApplications must be used within TenantProvider')
  return ctx
}
