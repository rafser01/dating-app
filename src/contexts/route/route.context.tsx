import React, { useState } from 'react'
import { createGenericContext } from '../../utils/create-generic-context'
import { RouteContextType } from '.'
import { RouteProviderProps } from './route.types'

const [useRouteContext, RouteContextProvider] =
  createGenericContext<RouteContextType>()

const RouteProvider = ({ children }: RouteProviderProps) => {
  const [currentRoute, setCurrentRoute] = useState<string | null>(null)

  const setCurrentUserRoute = (route: string) => {
    setCurrentRoute(route)
  }

  return (
    <RouteContextProvider
      value={{
        currentRoute,
        setCurrentUserRoute,
      }}>
      {children}
    </RouteContextProvider>
  )
}

export { useRouteContext, RouteProvider }
