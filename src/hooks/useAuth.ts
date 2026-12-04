import { createContext, useContext } from 'react'
import type { User } from '../api/types'

export const AuthContext = createContext<{
  user: User | null
  setUser: (user: User | null) => void
  isChecking: boolean
  sessionError: string | null
} | null>(null)

export function useAuth() {
  const auth = useContext(AuthContext)

  if (auth === null) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return auth
}