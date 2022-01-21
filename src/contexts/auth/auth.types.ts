import { ReactNode } from 'react'

export type AuthContextType = {
  setIsLoggedIn: (logged: boolean) => void
  isLoggedIn: boolean
  logout: () => void
  isInCompleted: boolean | null
  clearAuthContext: () => void
  accessToken: string | null
}

export type AuthProviderProps = {
  children: ReactNode
}
