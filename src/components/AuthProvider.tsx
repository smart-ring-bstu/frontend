import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { getCurrentUser } from '../api/auth'
import { getErrorMessage } from '../api/errors'
import type { User } from '../api/types'
import { AuthContext } from '../hooks/useAuth'

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isChecking, setIsChecking] = useState(true)
  const [sessionError, setSessionError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser)
      })
      .catch((error: unknown) => {
        if (active) setSessionError(getErrorMessage(error))
      })
      .finally(() => {
        if (active) setIsChecking(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, setUser, isChecking, sessionError }}
    >
      {children}
    </AuthContext.Provider>
  )
}