import React, { useEffect } from 'react'
import { useState } from 'react'

import { AuthContextType, AuthProviderProps } from './auth.types'
import { storage } from '../../utils/storage'
import { TOKEN_STORAGE, USER_ISINCOMPLETED } from '../../constants/storage'
import { createGenericContext } from '../../utils/create-generic-context'

const [useAuthContext, AuthContextProvider] =
  createGenericContext<AuthContextType>()

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isInCompleted, setIsInCompleted] = useState<boolean | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [pushToken, setPushToken] = useState<string | null>(null)

  const verifySession = async () => {
    const token = await storage.getString(TOKEN_STORAGE)
    if (!token) return
    const isIncompletedData = await storage.getString(USER_ISINCOMPLETED)
    setIsLoggedIn(true)
    setIsInCompleted(isIncompletedData === 'true')
  }

  useEffect(() => {
    verifySession()
  }, [])

  const logout = async () => {
    setIsInCompleted(null)
    setIsLoggedIn(false)
    await storage.clear()
  }

  return (
    <AuthContextProvider
      value={{
        isLoggedIn,
        logout,
        pushToken,
        setPushToken,
        isInCompleted,
        setIsLoggedIn: async (loggedIn: boolean) => {
          setIsLoggedIn(loggedIn)
          await storage.setString(USER_ISINCOMPLETED, 'false')
        },
      }}>
      {children}
    </AuthContextProvider>
  )
}

export { useAuthContext, AuthProvider }
