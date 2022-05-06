import { ReactNode } from 'react'

export type RouteContextType = {
  currentRoute: string | null
  setCurrentUserRoute: (route: string | null) => void
  openEmailSettings: boolean
  setOpenEmailSettings: (value: boolean) => void
  openLikes: boolean
  setOpenLikes: (value: boolean) => void
}

export type RouteProviderProps = {
  children: ReactNode
}
