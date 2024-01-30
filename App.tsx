import './src/i18n'
import 'react-native-gesture-handler'
import React, { useRef, RefObject, useEffect } from 'react'
import { AppState, Platform } from 'react-native'
import { QueryClientProvider } from 'react-query'
import * as Updates from 'expo-updates'
import { StatusBar } from 'expo-status-bar'
import { ThemeProvider as ReStyleThemeProvider } from '@shopify/restyle'
import KeyboardManager from 'react-native-keyboard-manager'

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
import Config from 'react-native-config'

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
import { NotificationType } from './src/types'
import { navigationRef } from './src/navigation/utils/Linking.navigation'
import { addAppStateBreadCrumbs, captureException } from './src/utils/sentry'
import { handleDeepLinkAction } from './src/service/DeepLink.service'
import { ampli } from './src/ampli'
import { LIKES_NAVIGATOR } from './src/navigation/constants/navigation.constant'
import { restyleTheme } from './src/theme/restyle/theme'
import { PENDING_STEP } from './src/fetchers/users.types'

setup()
export type RootParamList = {
  AUTH_NAVIGATOR: { screen: PENDING_STEP }
  PRIMARY_NAVIGATOR: undefined
}

const App = () => {
  const navigationReference =
    useRef<NavigationContainerRef<RootParamList>>(null)
  const { updateBadge } = useNotificationBadge()
  const foreGroundStart = useRef(0)
  setRootNavigation(
    navigationReference as RefObject<NavigationContainerRef<RootParamList>>
  )

  useBackButtonHandler(
    navigationReference as RefObject<NavigationContainerRef<RootParamList>>,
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
    KeyboardManager && KeyboardManager.setEnableAutoToolbar(false)
    if (__DEV__) {
      // For dev
    }
    checkAppUpdates()
    const unsubscribe = messaging().onMessage(
      async (remoteMessage: FirebaseMessagingTypes.RemoteMessage) => {
        if (remoteMessage?.data?.type) {
          showMessage(remoteMessage)
          switch (true) {
            case remoteMessage?.data?.type == NotificationType.LIKE:
              ampli.clickReceiveLikePushNotification({ platform: Platform.OS })
              store?.dispatch(getUserInterestedThunk())
              break
            case remoteMessage?.data?.type == NotificationType.MATCH:
              ampli.clickMatchPushNotification({ platform: Platform.OS })
              store?.dispatch(getConversationsThunk())
              break
            case remoteMessage?.data?.type == NotificationType.NEW_MESSAGE:
              ampli.clickReceiveMessagePushNotification({
                platform: Platform.OS,
              })
              store?.dispatch(getConversationsThunk())
              break
            case remoteMessage?.data?.type ==
              NotificationType.REFERRAL_SUPER_LIKES:
              ampli.clickReceiveReferralSuperLike({ platform: Platform.OS })
              await queryClient.invalidateQueries([QUERY_USER_REMAINING_LIKES])
              break
          }
        }

        await updateBadge(queryClient)
      }
    )

    messaging()
      .getInitialNotification()
      .then(async (remoteMessage) => {
        if (remoteMessage?.data?.link) {
          if (!ampli.isLoaded) {
            await ampli.load({
              client: { apiKey: Config.AMPLITUDE_API_KEY },
            })
          }

          handleDeepLinkAction({ path: remoteMessage?.data?.link })
        }
      })
      .catch((error) => {
        captureException(error as Error, '', '')
      })

    // Register background handler
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      if (Platform.OS == 'android' && remoteMessage?.data?.link) {
        handleDeepLinkAction({ path: remoteMessage?.data?.link })
      }
    })

    messaging().onNotificationOpenedApp(async (remoteMessage) => {
      if (!ampli.isLoaded) {
        await ampli.load({
          client: { apiKey: Config.AMPLITUDE_API_KEY },
        })
      }
      if (
        remoteMessage?.data?.link &&
        remoteMessage?.data?.link.includes('open/likes')
      ) {
        navigationRef?.current?.navigate(LIKES_NAVIGATOR)
        return
      }
      if (remoteMessage?.data?.link) {
        handleDeepLinkAction({ path: remoteMessage?.data?.link })
      }
    })

    return unsubscribe
  }, [])

  const setTime = () => {
    const start = new Date().getTime()
    foreGroundStart.current = start
  }
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async (nextAppState) => {
        if (nextAppState === 'active') {
          setTime()
          ampli.appForeground()
          addAppStateBreadCrumbs('foreground')
          // TODO: For iOS, Background service (remote notification) not trigged in task-manager, so once app is foregrounded, fetch counters, likes and messages
          // if (Platform.OS == 'ios') {
          //   store?.dispatch(getConversationsThunk())
          //   await updateBadge(queryClient)
          // }
        } else if (nextAppState === 'background') {
          const currentTime = new Date().getTime()
          const diff = Math.abs(currentTime - foreGroundStart.current) / 1000
          ampli.appBackground({
            sessionLength: Math.round(diff),
          })
          addAppStateBreadCrumbs('background', Math.round(diff) || 0)
        }
      }
    )

    return () => {
      subscription.remove()
    }
  }, [])

  /**
   * Define Task in TaskManager for background service
   */
  useEffect(() => {
    if (!ampli.isLoaded) {
      ampli.load({
        client: { apiKey: Config.AMPLITUDE_API_KEY },
      })
    }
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
                      <ReStyleThemeProvider theme={restyleTheme}>
                        <ThemeProvider>
                          <PaperProvider theme={paperTheme}>
                            <RootNavigator />
                            <StatusBar style="auto" />
                          </PaperProvider>
                        </ThemeProvider>
                      </ReStyleThemeProvider>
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
