import React, { useState } from 'react'
import { createGenericContext } from '../../utils/create-generic-context'
import { RouteContextType } from '.'
import { RouteProviderProps } from './route.types'

const [useRouteContext, RouteContextProvider] =
  createGenericContext<RouteContextType>()

const RouteProvider = ({ children }: RouteProviderProps) => {
  const [currentRoute, setCurrentRoute] = useState<string | null>(null)
  const [openEmailSettings, setOpenEmailSettings] = useState<boolean>(false)
  const [openLikes, setOpenLikes] = useState<boolean>(false)

  return (
    <RouteContextProvider
      value={{
        currentRoute,
        setCurrentUserRoute: setCurrentRoute,
        openEmailSettings,
        setOpenEmailSettings,
        openLikes,
        setOpenLikes,
      }}>
      {children}
    </RouteContextProvider>
  )
}

export { useRouteContext, RouteProvider }
