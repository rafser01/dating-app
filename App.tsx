import './src/i18n'
import 'react-native-gesture-handler'
import React, { useRef, useState, RefObject, useEffect } from 'react'
import { AppState, Platform } from 'react-native'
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
import { PersistGate } from 'redux-persist/integration/react'
import * as TaskManager from 'expo-task-manager'
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging'
import {
  canExit,
  setRootNavigation,
} from './src/navigation/utils/navigation-service'
import { RootNavigator } from './src/navigation/Root.navigator'

import { ThemeProvider, paperTheme } from './src/theme'
import { AuthProvider } from './src/contexts/auth/auth.context'
import { ActionSheetProvider } from '@expo/react-native-action-sheet'
import useBackButtonHandler from './src/hooks/use-back-button-handler'
import { Provider as PaperProvider } from 'react-native-paper'
import AppWrapper from './AppWrapper'
import { SendbirdProvider } from './src/contexts/senbird'
import { RouteProvider } from './src/contexts/route'
import store, { persistor } from './src/store'
import { setup } from './src/utils/setup'
import { queryClient } from './src/utils/query-client'
import { BACKGROUND_NOTIFICATION_TASK } from './src/constants'
import useNotificationBadge from './src/hooks/use-notification-badge'
import { getConversationsThunk } from './src/store/matches'
import { showMessage } from './src/utils/register-fcm-token'
import { getUserInterestedThunk } from './src/store/likes'
import { QUERY_USER_REMAINING_LIKES } from './src/constants/queries'

setup()
export type RootParamList = {
  AUTH_NAVIGATOR: undefined
  PRIMARY_NAVIGATOR: undefined
}

const App = () => {
  const navigationRef = useRef<NavigationContainerRef<RootParamList>>(null)
  const { updateBadge } = useNotificationBadge()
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
    }
  }

  useEffect(() => {
    if (__DEV__) {
      // For dev
    }
    checkAppUpdates()
    const unsubscribe = messaging().onMessage(
      async (remoteMessage: FirebaseMessagingTypes.RemoteMessage) => {
        const likeMessage = 'You have 1 new like'
        const matchMessage = "You've got a new match"

        const referringMessage = 'likes for referring'
        showMessage(remoteMessage)
        switch (true) {
          case remoteMessage?.notification?.body?.includes(likeMessage):
            store?.dispatch(getUserInterestedThunk())
            break
          case remoteMessage?.notification?.body?.includes(matchMessage):
            store?.dispatch(getConversationsThunk())
            break
          case remoteMessage?.notification?.body?.includes(referringMessage):
            await queryClient.invalidateQueries([QUERY_USER_REMAINING_LIKES])
            break
        }
        await updateBadge(queryClient)
      }
    )
    // Register background handler
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      showMessage(remoteMessage)
    })

    return unsubscribe
  }, [])

  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async (nextAppState) => {
        if (
          appState.current.match(/inactive|background/) &&
          nextAppState === 'active'
        ) {
          // TODO: For iOS, Background service (remote notification) not trigged in task-manager, so once app is foregrounded, fetch counters, likes and messages
          if (Platform.OS == 'ios') {
            store?.dispatch(getConversationsThunk())
            await updateBadge(queryClient)
          }
        }

        appState.current = nextAppState
        setAppStateVisible(appState.current)
      }
    )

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
    // This is works on android.
    TaskManager.defineTask(BACKGROUND_NOTIFICATION_TASK, async () => {
      store?.dispatch(getConversationsThunk())
      await updateBadge(queryClient)
    })
  }, [])

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider initialMetrics={initialWindowMetrics}>
          <ActionSheetProvider>
            <QueryClientProvider client={queryClient}>
              <AuthProvider>
                <RouteProvider>
                  <SendbirdProvider>
                    <AppWrapper>
                      <ThemeProvider>
                        <PaperProvider theme={paperTheme}>
                          <RootNavigator />
                          <StatusBar style="auto" />
                        </PaperProvider>
                      </ThemeProvider>
                    </AppWrapper>
                  </SendbirdProvider>
                </RouteProvider>
              </AuthProvider>
            </QueryClientProvider>
          </ActionSheetProvider>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  )
}

export default App
