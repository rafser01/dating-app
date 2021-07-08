import { ReactNode } from 'react'
import { UserUpdateRequest } from '../../api/user'
import { User } from '../../models/user.model'

export type UserContextType = {
  updateUserProfile: (user: UserUpdateRequest) => Promise<User>
  loadingUpdateUser: boolean
}

export type UserProviderProps = {
  children: ReactNode
}
