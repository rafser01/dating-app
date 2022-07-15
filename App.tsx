import './src/i18n'
import 'react-native-gesture-handler'
import React, { useRef, useState, RefObject, useEffect } from 'react'
import { AppState } from 'react-native'
import { QueryClientProvider } from 'react-query'
import * as Updates from 'expo-updates'
import { StatusBar } from 'expo-status-bar'
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context'
import * as Device from 'expo-device'
import { NavigationContainerRef } from '@react-navigation/native'
import { Provider } from 'react-redux'
import * as TaskManager from 'expo-task-manager'

import {
  canExit,
  RootNavigator,
  setRootNavigation,
} from './src/navigation/index'
import { ThemeProvider, paperTheme } from './src/theme'
import { AuthProvider } from './src/contexts/auth/auth.context'
import { ActionSheetProvider } from '@expo/react-native-action-sheet'
import useBackButtonHandler from './src/hooks/use-back-button-handler'
import { Provider as PaperProvider } from 'react-native-paper'
import AppWrapper from './AppWrapper'
import { SendbirdProvider } from './src/contexts/senbird'
import { RouteProvider } from './src/contexts/route'
import store from './src/store'
import { queryClient, setup } from './src/utils'
import { initializeSendbird } from './src/utils/initSendBird'
import { BACKGROUND_NOTIFICATION_TASK } from './src/constants'
import { getCounters, getUserInterested } from './src/fetchers/users'
import { setBadgeCountAsync } from 'expo-notifications'

setup()
export const sendbird = initializeSendbird()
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

  useEffect(() => {
    if (appStateVisible === 'active') {
      return
    }
  }, [appStateVisible])

  /**
   * Define Task in TaskManager for background service
   */
  useEffect(() => {
    TaskManager.defineTask(
      BACKGROUND_NOTIFICATION_TASK,
      async ({ data, error, executionInfo }) => {
        console.log(
          'Received a notification in the background!',
          data,
          error,
          executionInfo
        )
        const countersData = await getCounters()
        if (!countersData) return
        const likes = countersData?.number_likes
        const matches = countersData?.number_matches
        const total = likes + matches
        if (total > 0) {
          setBadgeCountAsync(total)
        }
        await queryClient.invalidateQueries('Counters')
        await queryClient.prefetchQuery(['UserInterested'], () =>
          getUserInterested()
        )
      }
    )
  }, [])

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
