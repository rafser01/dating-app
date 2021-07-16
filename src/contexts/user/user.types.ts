import { ReactNode } from 'react'
import { UserUpdateRequest } from '../../api/user'
import { UserPreference } from '../../models/user-preference.model'
import { User } from '../../models/user.model'

export type UserContextType = {
  userPreference?: UserPreference 
  updateUserProfile: (user: UserUpdateRequest) => Promise<User>
  updateUserPreference: (preference: UserPreference) => Promise<UserPreference>
  getUserPreference: () => Promise<UserPreference>
  loadingUpdateUser: boolean
  loadingUpdatePreference: boolean
  loadingUserPreference: boolean
}

export type UserProviderProps = {
  children: ReactNode
}
