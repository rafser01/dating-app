import { ReactNode } from 'react'

export type AuthContextType = {
  isLoggedIn: boolean
  setIsLoggedIn: (logged: boolean) => void
  logout: () => void
  isInCompleted: boolean | null
  pushToken: string | null
  setPushToken: (token: string) => void
}

export type AuthProviderProps = {
  children: ReactNode
}
