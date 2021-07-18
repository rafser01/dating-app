import React from 'react'
import { UserContextType, UserProviderProps } from './user.types'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import userService from '../../api/user'
import { useState } from 'react'
import { UserPreference } from '../../models/user-preference.model'

const [useUserContext, UserContextProvider] =
  createGenericContext<UserContextType>()

const UserProvider = ({ children }: UserProviderProps) => {
  const [userPreference, setUserPreference] = useState<UserPreference>()
  // const [userQuotes, setUserQuotes] = useState<Record<string, UserPreference>>()

  const [updateUserProfile, { loading: loadingUpdateUser }] = useHttp(
    userService.updateUserProfile
  )
  const [getUserPreferenceRequest, { loading: loadingUserPreference }] =
    useHttp(userService.getUserPreference)

  const [updateUserPreferenceRequest, { loading: loadingUpdatePreference }] =
    useHttp(userService.updateUserPreference)

  const getUserPreference = async () => {
    const data = await getUserPreferenceRequest('')
    setUserPreference(data)
    return data
  }

  const updateUserPreference = async (body: UserPreference) => {
    const data = await updateUserPreferenceRequest(body)
    setUserPreference(data)
    return data
  }

  return (
    <UserContextProvider
      value={{
        userPreference,
        updateUserProfile,
        updateUserPreference,
        getUserPreference,
        loadingUpdatePreference,
        loadingUpdateUser,
        loadingUserPreference,
      }}>
      {children}
    </UserContextProvider>
  )
}

export { useUserContext, UserProvider }
