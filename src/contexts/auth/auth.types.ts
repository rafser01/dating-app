import { ReactNode } from 'react'
import { TUser } from '../../fetchers/users.types'

export type AuthContextType = {
  user: TUser | null
  logout: () => void
  pushToken: string | null
  setPushToken: (token: string) => void
  isUserDataLoading: boolean
}

export type AuthProviderProps = {
  children: ReactNode
}
