import './src/i18n'
import 'react-native-gesture-handler'
import React, { useRef, useState, RefObject } from 'react'
import { LogBox } from 'react-native'
import {
  QueryClient,
  QueryCache,
  QueryClientProvider,
  Query,
} from 'react-query'

import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context'
import { NavigationContainerRef } from '@react-navigation/native'
import { enableScreens } from 'react-native-screens'
import * as Sentry from 'sentry-expo'
import * as Notifications from 'expo-notifications'

import { refreshToken } from './src/fetchers/auth'
import { RootNavigator, setRootNavigation } from './src/navigation'
import { exitRoutes } from './src/navigation/constants/exit-routes'
import { ThemeProvider } from './src/theme'
import { AuthProvider } from './src/contexts/auth/auth.context'
import { ActionSheetProvider } from '@expo/react-native-action-sheet'
import useBackButtonHandler from './src/hooks/use-back-button-handler'
import { Provider as PaperProvider } from 'react-native-paper'
import paperTheme from './src/theme/paper-theme'
import AppWrapper from './AppWrapper'
import { SendbirdProvider } from './src/contexts/senbird'
import { RouteProvider } from './src/contexts/route'

import { env } from './src/config/env'
import { StatusBar } from 'expo-status-bar'

if (env.SENTRY_DSN) {
  Sentry.init({
    dsn: env.SENTRY_DSN,
    enableInExpoDevelopment: true,
    debug: __DEV__, // Sentry will try to print out useful debugging information if something goes wrong with sending an event. Set this to `false` in production.
  })
}

enableScreens()

const canExit = (routeName: string) => exitRoutes.includes(routeName)

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: async (error: any, query: Query) => {
      if (
        error?.response?.status === 400 &&
        error?.response?.data?.error === 'Signature has expired'
      ) {
        try {
          await refreshToken()
          queryClient.refetchQueries(query.queryKey)
        } catch (err) {
          console.log('TODO: Redirect Login')
        }
      }
    },
  }),
})

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
})

LogBox.ignoreLogs(['Setting a timer', 'Animated'])

export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
}

const App = () => {
  const [initialNavigationState] = useState()
  const navigationRef = useRef<NavigationContainerRef<RootParamList>>(null)

  setRootNavigation(
    navigationRef as RefObject<NavigationContainerRef<RootParamList>>
  )

  useBackButtonHandler(
    navigationRef as RefObject<NavigationContainerRef<RootParamList>>,
    canExit
  )

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ActionSheetProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <RouteProvider>
              <SendbirdProvider>
                <AppWrapper>
                  <ThemeProvider>
                    <PaperProvider theme={paperTheme}>
                      <>
                        <RootNavigator
                          ref={navigationRef}
                          initialState={initialNavigationState}
                        />
                        <StatusBar style="auto" />
                      </>
                    </PaperProvider>
                  </ThemeProvider>
                </AppWrapper>
              </SendbirdProvider>
            </RouteProvider>
          </AuthProvider>
        </QueryClientProvider>
      </ActionSheetProvider>
    </SafeAreaProvider>
  )
}

export default App
