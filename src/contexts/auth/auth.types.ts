import { ReactNode } from 'react'

export type AuthContextType = {
  logout: () => void
}

export type AuthProviderProps = {
  children: ReactNode
}
