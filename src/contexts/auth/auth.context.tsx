import React from 'react'
import { useState } from 'react'
import * as Amplitude from 'expo-analytics-amplitude'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'

import { AuthContextType, AuthProviderProps } from './auth.types'
import { storage } from '../../utils/storage'
import {
  ACCESS_TOKEN_STORAGE,
  REFRESH_TOKEN_STORAGE,
} from '../../constants/storage'
import { createGenericContext } from '../../utils/create-generic-context'
import { AMPLITUDE_LOGOUT } from '../../constants/amplitude'

const [useAuthContext, AuthContextProvider] =
  createGenericContext<AuthContextType>()

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [pushToken, setPushToken] = useState<string | null>(null)
  const { data: user, refetch } = useQuery<TUser, Error>(
    ['Me'],
    () => getMe(),
    {
      retry: false,
    }
  )

  const logout = async () => {
    await storage.remove(ACCESS_TOKEN_STORAGE)
    await storage.remove(REFRESH_TOKEN_STORAGE)
    await refetch()
    Amplitude.logEventAsync(AMPLITUDE_LOGOUT)
  }

  return (
    <AuthContextProvider
      value={{
        isLoggedIn: user ? user?.profile_completed : false,
        logout,
        pushToken,
        setPushToken,
      }}>
      {children}
    </AuthContextProvider>
  )
}

export { useAuthContext, AuthProvider }
