import { ReactNode } from 'react'
import { UserProfileResponse, UserUpdateRequest } from '../../api/user'
import * as Location from 'expo-location'
import { UserPreference } from '../../models/user-preference.model'

import { User } from '../../models/user.model'
import { GetUserLocationRequest } from '../../api/map'
import {
  UserPremium,
  UserPremiumResponse,
} from '../../models/user-premium.model'
import {
  CreatePaymentIntent,
  CreatePaymentIntentResponse,
} from '../../api/payments'

export type UserContextType = {
  usersProfiles: Record<string, UserProfileResponse>
  userPreference?: UserPreference
  showPreferenceModal: boolean
  interestedUsers: User[]
  userPremium?: UserPremium
  userPaymentIntent?: CreatePaymentIntentResponse
  getUserPremium: () => Promise<UserPremiumResponse>
  getUserPaymentIntent: (
    intent: CreatePaymentIntent
  ) => Promise<CreatePaymentIntentResponse>
  updateUserPremium: (premium: UserPremium) => void
  setShowModal: (show: boolean) => void
  updateUserProfile: (user: UserUpdateRequest) => Promise<User>
  updateUserPreference: (preference: UserPreference) => Promise<UserPreference>
  getUserPreference: () => Promise<UserPreference>
  getUserProfile: (userId: string) => Promise<UserProfileResponse | null>
  deleteUserAccount: (reasons: string[]) => Promise<{ message: string }>
  updateUserLocation: (isSignup?: boolean) => void
  getInterestedUsers: () => void
  clearUserContext: () => void
  updateInterestedUser: (users: User[]) => void
  loadingInterestedUsers: boolean
  getUserLocation: (location: GetUserLocationRequest) => void
  updateUserLocationName: (locationName: string) => void
  updateUserProfileCompleted: (isCompleted: boolean) => void
  outOfLikes: boolean
  updateOutOfLikes: (state: boolean) => void
  validateUserProfile: () => void
  userProfileCompleted: boolean | null
  userLocation: string | null
  loadingUpdateUser: boolean
  loadingUserProfile: boolean
  loadingUpdatePreference: boolean
  loadingUserPreference: boolean
  loadingUpdatePremium: boolean
  loadingUserPremium: boolean
  loadingUserPaymentIntent: boolean
  location: Location.LocationObject | null
}

export type UserProviderProps = {
  children: ReactNode
}
