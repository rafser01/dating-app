import { ReactNode } from 'react'
import { UserProfileResponse, UserUpdateRequest } from '../../api/user'

import { UserPreference } from '../../models/user-preference.model'

import { User } from '../../models/user.model'

export type UserContextType = {
  usersProfiles: Record<string, UserProfileResponse>
  userPreference?: UserPreference
  showPreferenceModal: boolean
  interestedUsers: User[],
  setShowModal: (show: boolean) => void
  updateUserProfile: (user: UserUpdateRequest) => Promise<User>
  updateUserPreference: (preference: UserPreference) => Promise<UserPreference>
  getUserPreference: () => Promise<UserPreference>
  getUserProfile: (userId: string) => Promise<UserProfileResponse | null>
  deleteUserAccount: (reasons: string[]) => Promise<{ message: string }>
  updateUserLocation: () => void
  getInterestedUsers: () => void, 
  updateInterestedUser: (users: User[]) => void, 
  loadingInterestedUsers: boolean,
  loadingUpdateUser: boolean
  loadingUserProfile: boolean
  loadingUpdatePreference: boolean
  loadingUserPreference: boolean
}

export type UserProviderProps = {
  children: ReactNode
}
