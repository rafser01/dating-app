import React from 'react'
import { UserContextType, UserProviderProps } from './user.types'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import userService from '../../api/user'

const [useUserContext, UserContextProvider] =
  createGenericContext<UserContextType>()

const UserProvider = ({ children }: UserProviderProps) => {
  const [updateUserProfile, { loading: loadingUpdateUser }] = useHttp(
    userService.updateUserProfile
  )

  return (
    <UserContextProvider
      value={{
        updateUserProfile,
        loadingUpdateUser,
      }}>
      {children}
    </UserContextProvider>
  )
}

export { useUserContext, UserProvider }
