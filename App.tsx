import './src/i18n'
import 'react-native-gesture-handler'
import React, { useRef, useState, RefObject, useEffect } from 'react'
import { LogBox, AppState } from 'react-native'
import {
  QueryClient,
  QueryCache,
  QueryClientProvider,
  Query,
} from 'react-query'
import * as Updates from 'expo-updates'
import { StatusBar } from 'expo-status-bar'
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context'
import * as Device from 'expo-device'
import { NavigationContainerRef } from '@react-navigation/native'
import { enableScreens } from 'react-native-screens'
import * as Sentry from '@sentry/react-native'
import * as Notifications from 'expo-notifications'
import { Provider } from 'react-redux'

import { REFRESH_TOKEN_STORAGE } from './src/constants/storage'
import { refreshAccessToken } from './src/fetchers/auth'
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
import { storage } from './src/utils/storage'
import store from './src/store'
import { env } from './src/config/env'
import messageHandler from './src/utils/message-handler'
import { getVersion } from './src/utils/version'
import { OUT_OF_LIKES_SCREEN, SUBSCRIBED_USER } from './src/constants/storage'

import app from './app.json'
import {
  setLoggedIn,
  setRefreshLoading,
  setRefreshToken,
  setToken,
} from './src/store/user'
import { initAxiosInterceptor } from './src/fetchers/axios'

initAxiosInterceptor()
Sentry.init({
  dsn: env.SENTRY_DSN,
  enableInExpoDevelopment: true,
  debug: __DEV__, // Sentry will try to print out useful debugging information if something goes wrong with sending an event. Set this to `false` in production.
  environment: env.TARGET_NAME,
  release: `gather-app@${getVersion()}`,
  dist: app.expo.ios.buildNumber,
})

enableScreens()

const canExit = (routeName: string) => exitRoutes.includes(routeName)

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: async (error: any, query: Query) => {
      switch (error?.response?.status) {
        case 500:
          console.info(
            'Server error: ',
            error?.response?.status,
            error?.response?.data
          )
          messageHandler.danger(
            JSON.stringify(error?.response?.data || {}),
            false
          )
          break
        case 401: {
          console.info(
            'Server error: ',
            error?.response?.status,
            error?.response?.data
          )
          const refreshToken = await storage.getString(REFRESH_TOKEN_STORAGE)
          if (refreshToken) {
            store?.dispatch(setRefreshLoading(true))
            refreshAccessToken(refreshToken)
              .then(() => {
                store?.dispatch(setRefreshLoading(false))
                queryClient.refetchQueries(query.queryKey)
              })
              .catch((_e) => {
                // TODO: send the error log into sentry
                storage.clear()
                queryClient.clear()
                store?.dispatch(setRefreshLoading(false))
                store?.dispatch(setLoggedIn(false))
                store?.dispatch(setToken(null))
                store?.dispatch(setRefreshToken(null))
                console.info(
                  "Couldn't refresh token: ",
                  _e?.response?.status,
                  _e?.response?.data
                )
              })
          } else {
            store?.dispatch(setLoggedIn(false))
            store?.dispatch(setToken(null))
            store?.dispatch(setRefreshToken(null))
          }
          break
        }
        default:
          break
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
  const appState = useRef(AppState.currentState)
  const [appStateVisible, setAppStateVisible] = useState(appState.current)
  setRootNavigation(
    navigationRef as RefObject<NavigationContainerRef<RootParamList>>
  )

  useBackButtonHandler(
    navigationRef as RefObject<NavigationContainerRef<RootParamList>>,
    canExit
  )

  const checkAppUpdates = async () => {
    if (!Device.isDevice) return
    try {
      const update = await Updates.checkForUpdateAsync()
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync()
        // ... notify user of update ...
        Updates.reloadAsync()
      }
    } catch (error) {
      // handle or log error
      console.log('Please try again', error)
    }
  }

  useEffect(() => {
    checkAppUpdates()
  }, [])

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        console.log('App has come to the foreground!')
      }

      appState.current = nextAppState
      setAppStateVisible(appState.current)
    })

    return () => {
      subscription.remove()
    }
  }, [])

  const clearStorage = async () => {
    await storage.remove(OUT_OF_LIKES_SCREEN)
    await storage.remove(SUBSCRIBED_USER)
  }

  useEffect(() => {
    if (appStateVisible === 'active') {
      return
    }
    clearStorage()
  }, [appStateVisible])

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ActionSheetProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <RouteProvider>
              <SendbirdProvider>
                <Provider store={store}>
                  <AppWrapper>
                    <ThemeProvider>
                      <PaperProvider theme={paperTheme}>
                        <RootNavigator
                          ref={navigationRef}
                          initialState={initialNavigationState}
                        />
                        <StatusBar style="auto" />
                      </PaperProvider>
                    </ThemeProvider>
                  </AppWrapper>
                </Provider>
              </SendbirdProvider>
            </RouteProvider>
          </AuthProvider>
        </QueryClientProvider>
      </ActionSheetProvider>
    </SafeAreaProvider>
  )
}

export default App
