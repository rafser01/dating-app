import { ReactNode } from 'react'

export type AuthContextType = {
  isLoggedIn: boolean
  setIsLoggedIn: (logged: boolean) => void
  isProfileCompleted: boolean
  setIsProfileCompleted: (logged: boolean) => void
  pushToken: string | null
  setPushToken: (token: string) => void
  logout: () => void
}

export type AuthProviderProps = {
  children: ReactNode
}
