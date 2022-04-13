import { ReactNode } from 'react'

export type AuthContextType = {
  isLoggedIn: boolean
  logout: () => void
  pushToken: string | null
  setPushToken: (token: string) => void
}

export type AuthProviderProps = {
  children: ReactNode
}
