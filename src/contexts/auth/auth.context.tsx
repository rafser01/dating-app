import React, { useEffect } from 'react'
import { useState } from 'react'
import * as Amplitude from 'expo-analytics-amplitude'

import { AuthContextType, AuthProviderProps } from './auth.types'
import { storage } from '../../utils/storage'
import { TOKEN_STORAGE, IS_PROFILE_COMPLETED } from '../../constants/storage'
import { createGenericContext } from '../../utils/create-generic-context'
import { AMPLITUDE_LOGOUT } from '../../constants/amplitude'

const [useAuthContext, AuthContextProvider] =
  createGenericContext<AuthContextType>()

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isProfileCompleted, setIsProfileCompleted] = useState<boolean>(false)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [pushToken, setPushToken] = useState<string | null>(null)

  useEffect(() => {
    const verifySession = async () => {
      if (await storage.getString(TOKEN_STORAGE)) {
        setIsLoggedIn(true)
      }
      if (await storage.getString(IS_PROFILE_COMPLETED)) {
        setIsProfileCompleted(true)
      }
    }
    verifySession()
  }, [])

  const logout = async () => {
    setIsLoggedIn(false)
    setIsProfileCompleted(false)
    await storage.remove(TOKEN_STORAGE)
    Amplitude.logEventAsync(AMPLITUDE_LOGOUT)
  }

  return (
    <AuthContextProvider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        isProfileCompleted,
        setIsProfileCompleted,
        pushToken,
        setPushToken,
        logout,
      }}>
      {children}
    </AuthContextProvider>
  )
}

export { useAuthContext, AuthProvider }
