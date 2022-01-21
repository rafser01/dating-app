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
  const [accessToken, setAccessToken] = useState<string | null>(null)

  const verifySession = async () => {
    if (accessToken) return
    const token = await storage.getString(TOKEN_STORAGE)
    const isIncompletedData = await storage.getString(USER_ISINCOMPLETED)
    if (!token) return
    setAccessToken(token)
    setIsLoggedIn(true)
    setIsInCompleted(isIncompletedData === 'true')
  }

  useEffect(() => {
    verifySession()
  }, [])

  const logout = async () => {
    setIsLoggedIn(false)
    setAccessToken(null)
    await storage.clear()
  }

  const clearAuthContext = () => {
    setIsInCompleted(null)
    setIsLoggedIn(false)
    setAccessToken(null)
  }

  return (
    <AuthContextProvider
      value={{
        isLoggedIn,
        isInCompleted,
        accessToken,
        clearAuthContext,
        logout,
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
