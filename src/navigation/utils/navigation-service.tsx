import React from 'react'
import {
  PartialState,
  NavigationState,
  NavigationContainerRef,
} from '@react-navigation/native'
import { exitRoutes } from '../constants/index'

type RootNavigationNames = 'navigate' | 'goBack' | 'resetRoot' | 'getRootState'

type RootNavigation = {
  navigate: (name: string) => { name: string }
  goBack: () => void
  resetRoot: (state?: PartialState<NavigationState> | NavigationState) => void
  getRootState: () => NavigationState
}

export const rootNavigation: RootNavigation = {
  navigate: (name: string) => ({
    name,
  }),
  goBack: () => {}, // eslint-disable-line @typescript-eslint/no-empty-function
  resetRoot: (state?: PartialState<NavigationState> | NavigationState) => {}, // eslint-disable-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-empty-function
  getRootState: (): NavigationState => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return {} as any
  },
}

export const setRootNavigation = (
  ref: React.RefObject<NavigationContainerRef>
) => {
  for (const method in rootNavigation) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rootNavigation[method as RootNavigationNames] = (...args: any) => {
      if (ref.current) {
        return ref.current[method](...args)
      }
    }
  }
}

export const canExit = (routeName: string) => exitRoutes.includes(routeName)
