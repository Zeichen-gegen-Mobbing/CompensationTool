import { createContext, useContext, useState } from 'react'
import { readJSON, writeJSON } from '../lib/storage'

const STORAGE_KEY = 'ct_currentUser'
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => readJSON(STORAGE_KEY, null))

  function login() {
    const user = { loggedIn: true }
    writeJSON(STORAGE_KEY, user)
    setCurrentUser(user)
  }

  function logout() {
    writeJSON(STORAGE_KEY, null)
    setCurrentUser(null)
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn: !!currentUser?.loggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
