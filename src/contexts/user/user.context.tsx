import React from 'react'
import { UserContextType, UserProviderProps } from './user.types'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import userService, { UserProfileResponse } from '../../api/user'
import { useState } from 'react'
import { UserPreference } from '../../models/user-preference.model'

const [useUserContext, UserContextProvider] =
  createGenericContext<UserContextType>()

const UserProvider = ({ children }: UserProviderProps) => {
  const [userPreference, setUserPreference] = useState<UserPreference>()
  const [usersProfiles, setUsersProfiles] = useState<
    Record<string, UserProfileResponse>
  >({})
  // const [userQuotes, setUserQuotes] = useState<Record<string, UserPreference>>()

  const [updateUserProfile, { loading: loadingUpdateUser }] = useHttp(
    userService.updateUserProfile
  )
  const [getUserPreferenceRequest, { loading: loadingUserPreference }] =
    useHttp(userService.getUserPreference)

  const [getUserProfileRequest, { loading: loadingUserProfile }] = useHttp(
    userService.getUserProfile
  )

  const [updateUserPreferenceRequest, { loading: loadingUpdatePreference }] =
    useHttp(userService.updateUserPreference)

  const getUserPreference = async () => {
    const data = await getUserPreferenceRequest('')
    setUserPreference(data)
    return data
  }
  const getUserProfile = async (id: string) => {
    const user = await getUserProfileRequest(id)
    setUsersProfiles(users => ({ ...users, [id]: user }))
    return user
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
        usersProfiles,
        getUserProfile,
        updateUserProfile,
        updateUserPreference,
        getUserPreference,
        loadingUserProfile,
        loadingUpdatePreference,
        loadingUpdateUser,
        loadingUserPreference,
      }}>
      {children}
    </UserContextProvider>
  )
}

export function useUserProfile(id?: string) {
  const { usersProfiles } = useUserContext()
  return id && usersProfiles[id] ? usersProfiles[id] : null
}

export { useUserContext, UserProvider }
