import { ReactNode } from 'react'

export type RouteContextType = {
  currentRoute: string | null
  setCurrentUserRoute: (route: string) => void
}

export type RouteProviderProps = {
  children: ReactNode
}
