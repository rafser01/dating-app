import React from 'react'
import { UserContextType, UserProviderProps } from './user.types'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import userService, { UserProfileResponse } from '../../api/user'
import { useState } from 'react'
import { UserPreference } from '../../models/user-preference.model'
import * as Location from 'expo-location'
import { Image } from 'react-native'
import { User } from '../../models'

const [useUserContext, UserContextProvider] =
  createGenericContext<UserContextType>()

const UserProvider = ({ children }: UserProviderProps) => {
  const [showPreferenceModal, setShowPreferenceModal] = useState<boolean>(false)
  const [userPreference, setUserPreference] = useState<UserPreference>()
  const [usersProfiles, setUsersProfiles] = useState<
    Record<string, UserProfileResponse>
  >({})
  const [interestedUsers, setInterestedUsers] = useState<User[]>([])

  const [updateUserProfile, { loading: loadingUpdateUser }] = useHttp(
    userService.updateUserProfile
  )
  const [getUserPreferenceRequest, { loading: loadingUserPreference }] =
    useHttp(userService.getUserPreference)

  const [getUserProfileRequest, { loading: loadingUserProfile }] = useHttp(
    userService.getUserProfile
  )

  const [getUserInterestedRequest, { loading: loadingInterestedUsers }] =
    useHttp<User[], void>(userService.getUserInterested)

  const [deleteUserAccountRequest] = useHttp(userService.deleteUserAccount)

  const [updateUserPreferenceRequest, { loading: loadingUpdatePreference }] =
    useHttp(userService.updateUserPreference)

  const getUserPreference = async () => {
    const data = await getUserPreferenceRequest('')
    setUserPreference(data)
    return data
  }

  const getUserProfile = async (id: string) => {
    try {
      const user = await getUserProfileRequest(id)
      setUsersProfiles(users => ({ ...users, [id]: user }))
      const image = user.images.length > 0 ? user.images[0] : null
      if (image) await Image.prefetch(image.url)
      return user
    } catch (err) {
      return null
    }
  }

  const updateUserLocation = async () => {
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    })
    const { latitude, longitude } = location.coords
    updateUserProfile({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
    })
  }

  const updateUserPreference = async (body: UserPreference) => {
    const data = await updateUserPreferenceRequest(body)
    setUserPreference(data)
    return data
  }
  const deleteUserAccount = async (reasons: string[]) => {
    const data = await deleteUserAccountRequest(reasons)
    return data
  }

  const setShowModal = (show: boolean) => setShowPreferenceModal(show)

  const getInterestedUsers = async () => {
    const data = await getUserInterestedRequest()
    setInterestedUsers(data)
  }

  const updateInterestedUser = (users: User[]) => {
    setInterestedUsers(users)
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
        updateUserLocation,
        deleteUserAccount,
        setShowModal,
        getInterestedUsers,
        updateInterestedUser,
        loadingInterestedUsers,
        interestedUsers,
        showPreferenceModal,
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
