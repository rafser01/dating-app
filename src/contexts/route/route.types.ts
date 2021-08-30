import { ReactNode } from 'react'

export type RouteContextType = {
  currentRoute: string | null
  setCurrentUserRoute: (route: string | null) => void
}

export type RouteProviderProps = {
  children: ReactNode
}
