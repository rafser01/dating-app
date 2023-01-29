import React from 'react'

import { AuthContextType, AuthProviderProps } from './auth.types'
import { createGenericContext } from '../../utils/create-generic-context'

import { reset } from '../../utils/query-client'
import { ampli } from '../../ampli'

const [useAuthContext, AuthContextProvider] =
  createGenericContext<AuthContextType>()

/**
 *
 * @deprecated
 * Only used for Setting user dispatch for Redux store & setting Push token & logout
 * To be removed in future , but make sure NOT to extend its functionality in future instead use Redux.
 */
const AuthProvider = ({ children }: AuthProviderProps) => {
  const logout = async () => {
    await reset()
    ampli.logout()
  }

  return (
    <AuthContextProvider
      value={{
        logout,
      }}>
      {children}
    </AuthContextProvider>
  )
}

export { useAuthContext, AuthProvider }
