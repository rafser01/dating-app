import React from 'react'
import { useState } from 'react'
import * as Amplitude from 'expo-analytics-amplitude'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'

import { AuthContextType, AuthProviderProps } from './auth.types'
import { createGenericContext } from '../../utils/create-generic-context'
import { AMPLITUDE_LOGOUT } from '../../constants/amplitude'
import store from '../../store'
import { setLoggedIn, setUser } from '../../store/user'
import { reset } from '../../utils/query-client'

const [useAuthContext, AuthContextProvider] =
  createGenericContext<AuthContextType>()

/**
 *
 * @deprecated
 * Only used for Setting user dispatch for Redux store & setting Push token & logout
 * To be removed in future , but make sure NOT to extend its functionality in future instead use Redux.
 */
const AuthProvider = ({ children }: AuthProviderProps) => {
  const [pushToken, setPushToken] = useState<string | null>(null)
  const {
    data: user,
    isLoading: isUserDataLoading,
    isError,
  } = useQuery<TUser, Error>(['Me'], () => getMe(), {
    retry: false,
  })

  if (!isUserDataLoading && !isError) {
    store.dispatch(setUser(user as TUser))
    if (user && user?.profile_completed) {
      store.dispatch(setLoggedIn(true))
    }
  }
  const logout = async () => {
    await reset()
    Amplitude.logEventAsync(AMPLITUDE_LOGOUT)
  }

  return (
    <AuthContextProvider
      value={{
        user: user || null,
        logout,
        pushToken,
        setPushToken,
        isUserDataLoading,
      }}>
      {children}
    </AuthContextProvider>
  )
}

export { useAuthContext, AuthProvider }
