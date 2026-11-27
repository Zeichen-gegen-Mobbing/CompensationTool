import { createContext, useContext, useEffect, useState } from 'react'
import { readJSON, writeJSON } from '../lib/storage'
import { createDefaultProfile } from '../data/seed'

const STORAGE_KEY = 'ct_profile'
const ProfileContext = createContext(null)

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => readJSON(STORAGE_KEY, createDefaultProfile()))

  useEffect(() => {
    writeJSON(STORAGE_KEY, profile)
  }, [profile])

  function updateProfile(patch) {
    setProfile((prev) => ({ ...prev, ...patch }))
  }

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
