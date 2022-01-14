import React from 'react'
import { UserContextType, UserProviderProps } from './user.types'
import { useHttp } from '../../hooks/use-http/use-http'
import { createGenericContext } from '../../utils/create-generic-context'
import userService, {
  UserProfileCompletedResponse,
  UserProfileResponse,
} from '../../api/user'
import { useState } from 'react'
import { UserPreference } from '../../models/user-preference.model'
import * as Location from 'expo-location'
import { Image } from 'react-native'
import { User } from '../../models'
import { UserUpdateRequest } from '../../api/user/user.types'
import mapService, { GetUserLocationRequest } from '../../api/map'
import {
  UserPremium,
  UserPremiumResponse,
} from '../../models/user-premium.model'
import UserPremiumService from '../../api/user-premium'
import createPaymentService, {
  CreatePaymentIntent,
  CreatePaymentIntentResponse,
} from '../../api/payments'

const [useUserContext, UserContextProvider] =
  createGenericContext<UserContextType>()

const UserProvider = ({ children }: UserProviderProps) => {
  const [location, setLocation] = useState<Location.LocationObject | null>(null)
  const [outOfLikes, setOutOfLikes] = useState<boolean>(false)
  const [userProfileCompleted, setUserProfileCompleted] = useState<
    boolean | null
  >(null)
  const [userLocation, setUserLocation] = useState<string | null>(null)
  const [showPreferenceModal, setShowPreferenceModal] = useState<boolean>(false)
  const [userPreference, setUserPreference] = useState<
    UserPreference | undefined
  >()
  const [userPremium, setUserPremium] = useState<UserPremium | undefined>()
  const [userPaymentIntent, setUserPaymentIntent] = useState<
    CreatePaymentIntentResponse | undefined
  >()
  const [usersProfiles, setUsersProfiles] = useState<
    Record<string, UserProfileResponse>
  >({})
  const [interestedUsers, setInterestedUsers] = useState<User[]>([])

  const [updateUserProfileRequest, { loading: loadingUpdateUser }] = useHttp(
    userService.updateUserProfile
  )
  const [getUserPreferenceRequest, { loading: loadingUserPreference }] =
    useHttp<UserPreference, void>(userService.getUserPreference)

  const [getUserPremiumRequest, { loading: loadingUserPremium }] = useHttp<
    UserPremiumResponse,
    void
  >(UserPremiumService.getUserPremium)

  const [getUserProfileRequest, { loading: loadingUserProfile }] = useHttp(
    userService.getUserProfile
  )

  const [getUserInterestedRequest, { loading: loadingInterestedUsers }] =
    useHttp<User[], void>(userService.getUserInterested)

  const [deleteUserAccountRequest] = useHttp(userService.deleteUserAccount)

  const [validateUserProfileRequest] = useHttp<
    UserProfileCompletedResponse,
    void
  >(userService.validateUserProfile)

  const [getUserLocationRequest] = useHttp(mapService.getLocationName)

  const [updateUserPreferenceRequest, { loading: loadingUpdatePreference }] =
    useHttp(userService.updateUserPreference)

  const [updateUserPremiumRequest, { loading: loadingUpdatePremium }] = useHttp(
    UserPremiumService.updateUserPremium
  )

  const [getUserPaymentIntentRequest, { loading: loadingUserPaymentIntent }] =
    useHttp(createPaymentService.getPaymentIntent)

  const updateUserProfile = async (body: UserUpdateRequest) => {
    const data = await updateUserProfileRequest(body)
    return data
  }

  const getUserPreference = async () => {
    const data = await getUserPreferenceRequest()
    setUserPreference(data)
    return data
  }

  const getUserPremium = async () => {
    const data = await getUserPremiumRequest()
    setUserPremium(data)
    return data
  }

  const getUserProfile = async (id: string) => {
    try {
      const user = await getUserProfileRequest(id)
      setUsersProfiles((users) => ({ ...users, [id]: user }))
      const image = user.images.length > 0 ? user.images[0] : null
      if (image && image.url) await Image.prefetch(image.url)
      return user
    } catch (err) {
      console.error(err)
      return null
    }
  }

  const updateUserLocation = async (isSignup?: boolean) => {
    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      })
      setLocation(location)
      const response = await getUserLocationRequest({
        lat: location.coords.latitude.toString(),
        lng: location.coords.longitude.toString(),
      })
      const params: UserUpdateRequest = {
        longitude: location?.coords.longitude.toString(),
        latitude: location?.coords.latitude.toString(),
      }

      if (response.length > 0) {
        setUserLocation(response[0].name)
        params.location = response[0].name
      }
      if (isSignup) {
        params.pending_signup_step = 'SIGN_UP_GENDER_SCREEN'
      }
      await updateUserProfile(params)
    } catch (err) {
      console.error(err)
    }
  }

  const updateUserPremium = async (body: UserPremium) => {
    const data = await updateUserPremiumRequest(body)
    setUserPremium(data)
    return data
  }

  const getUserPaymentIntent = async (body: CreatePaymentIntent) => {
    const data = await getUserPaymentIntentRequest(body)
    setUserPaymentIntent(data)
    return data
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

  const getUserLocation = async (location: GetUserLocationRequest) => {
    await getUserLocationRequest(location).then(async (result) => {
      if (result.length > 0) {
        setUserLocation(result[0].name)
      }
    })
  }

  const setShowModal = (show: boolean) => setShowPreferenceModal(show)

  const getInterestedUsers = async () => {
    const data = await getUserInterestedRequest()
    setInterestedUsers(data)
  }

  const validateUserProfile = async () => {
    const data = await validateUserProfileRequest()
    setUserProfileCompleted(data.profile_completed)
  }

  const updateInterestedUser = (users: User[]) => {
    setInterestedUsers(users)
  }

  const updateUserLocationName = (locationName: string) =>
    setUserLocation(locationName)

  const updateUserProfileCompleted = (isCompleted: boolean) =>
    setUserProfileCompleted(isCompleted)

  const clearUserContext = () => {
    setLocation(null)
    setUserProfileCompleted(null)
    setUserLocation(null)
    setShowPreferenceModal(false)
    setUserPreference(undefined)
    setUserPremium(undefined)
    setUserPaymentIntent(undefined)
    setUsersProfiles({})
    setInterestedUsers([])
  }
  const updateOutOfLikes = (state: boolean) => {
    setOutOfLikes(state)
  }

  return (
    <UserContextProvider
      value={{
        userPreference,
        userPremium,
        userPaymentIntent,
        usersProfiles,
        location,
        userLocation,
        userProfileCompleted,
        outOfLikes,
        updateOutOfLikes,
        clearUserContext,
        getUserProfile,
        updateUserProfile,
        updateUserPreference,
        updateUserPremium,
        getUserPreference,
        getUserPremium,
        getUserPaymentIntent,
        updateUserLocation,
        deleteUserAccount,
        setShowModal,
        getInterestedUsers,
        updateInterestedUser,
        updateUserProfileCompleted,
        loadingInterestedUsers,
        interestedUsers,
        getUserLocation,
        validateUserProfile,
        updateUserLocationName,
        showPreferenceModal,
        loadingUserProfile,
        loadingUpdatePreference,
        loadingUpdatePremium,
        loadingUpdateUser,
        loadingUserPreference,
        loadingUserPremium,
        loadingUserPaymentIntent,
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
