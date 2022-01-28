import { useFonts } from 'expo-font'
import React, { ReactNode, useEffect, useRef } from 'react'
import { useCallback } from 'react'
import { useState } from 'react'
import { View } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import * as Amplitude from 'expo-analytics-amplitude'
import * as Notifications from 'expo-notifications'
import FlashMessage from 'react-native-flash-message'
import Constants from 'expo-constants'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
// import { showMessage } from 'react-native-flash-message'

import { useAuthContext } from './src/contexts/auth/auth.context'
import { registerForPushNotificationsAsync } from './src/utils/push-notifications'
import { AMPLITUDE_REFERRAL_LINK_EVENT } from './src/constants/amplitude'
import { env } from './src/config/env'

type Props = {
  children: ReactNode
}

const AppWrapper = ({ children }: Props) => {
  const { top } = useSafeAreaInsets()
  const { setPushToken } = useAuthContext()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const notificationListener = useRef<any>()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const responseListener = useRef<any>()
  const [appIsReady, setAppIsReady] = useState<boolean>(false)
  const [fontsLoaded] = useFonts({
    'Aclonica-Regular': require('./src/assets/fonts/Aclonica-Regular.ttf'),
    'Alata-Regular': require('./src/assets/fonts/Alata-Regular.ttf'),
    'NATS-Regular': require('./src/assets/fonts/NATS-Regular.ttf'),
    'HelveticaNeue-Regular': require('./src/assets/fonts/HelveticaNeue-Regular.ttf'),
    'HelveticaNeue-Bold': require('./src/assets/fonts/HelveticaNeue-Bold.ttf'),
    'HelveticaNeue-Italic': require('./src/assets/fonts/HelveticaNeue-Italic.ttf'),
  })

  useEffect(() => {
    const init = async () => {
      if (!env.AMPLITUDE_API_KEY) {
        return
      }
      if (Constants.appOwnership === 'standalone') {
        const { default: Branch } = await import('expo-branch')
        Branch.subscribe(({ error }: Record<string, unknown>) => {
          if (error) {
            console.error('Error from Branch: ')
          } else {
            Amplitude.logEventAsync(AMPLITUDE_REFERRAL_LINK_EVENT)
          }
        })
      }
      await Amplitude.initializeAsync(env.AMPLITUDE_API_KEY)
      Amplitude.setTrackingOptionsAsync({ disableCarrier: true })
    }

    init()
  }, [])

  useEffect(() => {
    const init = async () => {
      const token = await registerForPushNotificationsAsync()
      if (token) setPushToken(token)
      // This listener is fired whenever a notification is received while the app is foregrounded
      // notificationListener.current =
      //   Notifications.addNotificationReceivedListener(
      //     (event: Notifications.Notification) => {
      //       showMessage({
      //         message: event.request.content.title || '',
      //         description: event.request.content.body || '',
      //         type: 'success',
      //       })
      //     }
      //   )

      // This listener is fired whenever a user taps on or interacts with a notification (works when app is foregrounded, backgrounded, or killed)
      responseListener.current =
        Notifications.addNotificationResponseReceivedListener(
          (event: Notifications.NotificationResponse) => {
            console.log(event)
          }
        )
    }

    init()
    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current)
      Notifications.removeNotificationSubscription(responseListener.current)
    }
  }, [])

  useEffect(() => {
    const init = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000))
      } catch (err) {
        console.warn('SetAppReady', err)
      } finally {
        setAppIsReady(true)
      }
    }
    init()
  }, [fontsLoaded])

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) await SplashScreen.hideAsync()
  }, [appIsReady])

  if (!appIsReady && !fontsLoaded) return null
  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <FlashMessage position="top" style={{ paddingTop: top }} />
      {children}
    </View>
  )
}

export default AppWrapper
