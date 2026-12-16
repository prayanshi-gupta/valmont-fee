import { createContext, useContext, useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage.js'

const SavedContext = createContext(null)

export function SavedProvider({ children }) {
  const [savedEventIds, setSavedEventIds] = useState(
    () => new Set(loadFromStorage('valmont_saved_events', []))
  )

  useEffect(() => saveToStorage('valmont_saved_events', [...savedEventIds]), [savedEventIds])

  function toggleEvent(id) {
    setSavedEventIds((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <SavedContext.Provider value={{ savedEventIds, toggleEvent }}>
      {children}
    </SavedContext.Provider>
  )
}

export function useSaved() {
  const ctx = useContext(SavedContext)
  if (!ctx) throw new Error('useSaved must be used within SavedProvider')
  return ctx
}
