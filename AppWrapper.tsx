import { useFonts } from 'expo-font'
import React, { ReactNode, useEffect } from 'react'
import { useCallback } from 'react'
import { useState } from 'react'
import { View } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import * as Amplitude from 'expo-analytics-amplitude'
import FlashMessage from 'react-native-flash-message'
import Constants from 'expo-constants'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import {
  AMPLITUDE_API_KEY,
  AMPLITUDE_REFERRAL_LINK_EVENT,
} from './src/constants/amplitude'

type Props = {
  children: ReactNode
}

const AppWrapper = ({ children }: Props) => {
  const { top } = useSafeAreaInsets()
  const [appIsReady, setAppIsReady] = useState(false)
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
      await Amplitude.initializeAsync(AMPLITUDE_API_KEY)
      Amplitude.setTrackingOptionsAsync({ disableCarrier: true })
    }
    init()
  }, [])

  useEffect(() => {
    (async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000))
      } catch (err) {
        console.warn('SetAppReady', err)
      } finally {
        setAppIsReady(true)
      }
    })()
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
