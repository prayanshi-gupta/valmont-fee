import { createContext, useContext, useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage.js'

const AuthContext = createContext(null)

// The three original demo accounts — preserved exactly as they were in
// Evaluation 1. Any password works for these; this is a frontend demo,
// not real authentication.
const DEMO_ACCOUNTS = {
  'customer@valmont.com': { role: 'customer', name: 'Demo Shopper' },
  'admin@valmont.com': { role: 'admin', name: 'Mall Admin' },
  'aurelia@valmont.com': { role: 'tenant', name: 'Aurelia Team', storeName: 'Aurelia' },
}

/**
 * AuthProvider — genuinely shared state: which demo user is logged in
 * and what role they have. Every page that needs to know "who is the
 * current user" reads this instead of each page tracking its own copy.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadFromStorage('valmont_user', null))
  // Demo-registered customer accounts created via the Register page.
  const [registeredUsers, setRegisteredUsers] = useState(() =>
    loadFromStorage('valmont_registered_users', [])
  )

  useEffect(() => saveToStorage('valmont_user', user), [user])
  useEffect(() => saveToStorage('valmont_registered_users', registeredUsers), [registeredUsers])

  // Simulated async login — resolves/rejects like a real network call
  // would, so the Login page can demonstrate loading/error states.
  function login(email, _password, selectedRole) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const normalized = email.trim().toLowerCase()
        const account =
          DEMO_ACCOUNTS[normalized] ||
          (registeredUsers.find((u) => u.email === normalized) || null)

        if (!account) {
          reject(new Error('No demo account matches that email.'))
          return
        }
        if (selectedRole && account.role !== selectedRole) {
          reject(new Error(`That email belongs to the ${account.role} demo account.`))
          return
        }
        const loggedInUser = { email: normalized, ...account }
        setUser(loggedInUser)
        resolve(loggedInUser)
      }, 600)
    })
  }

  function registerCustomer({ name, email }) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const normalized = email.trim().toLowerCase()
        if (DEMO_ACCOUNTS[normalized] || registeredUsers.some((u) => u.email === normalized)) {
          reject(new Error('An account with that email already exists.'))
          return
        }
        const newUser = { email: normalized, role: 'customer', name }
        setRegisteredUsers((prev) => [...prev, newUser])
        setUser(newUser)
        resolve(newUser)
      }, 600)
    })
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, registerCustomer, demoAccounts: DEMO_ACCOUNTS }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
