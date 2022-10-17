import { useFonts } from 'expo-font'
import React, { ReactNode, useEffect } from 'react'
import { useCallback } from 'react'
import { useState } from 'react'
import { View, StyleSheet } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import * as Amplitude from 'expo-analytics-amplitude'
import FlashMessage from 'react-native-flash-message'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import branch from 'react-native-branch'
import Config from 'react-native-config'
import { captureException } from './src/utils/sentry'
import { initializeSendbird } from './src/utils/initSendBird'
import { REFERRAL_LINK } from './src/constants'
import { storage } from './src/utils'

type Props = {
  children: ReactNode
}
export const sendbird = initializeSendbird()

const AppWrapper = ({ children }: Props) => {
  const { top } = useSafeAreaInsets()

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
    /** Initialize branch */
    const init = async () => {
      branch.subscribe(async ({ error }) => {
        if (error) {
          captureException(new Error(error), '', '')
          return
        }
      })
      // Following variables will be used in api in referral
      // const latestParams = await branch.getLatestReferringParams() // params from last open
      const installParams = await branch.getFirstReferringParams() // params from original install
      try {
        if (installParams && installParams['~referring_link']) {
          const raw = installParams['~referring_link']
            ?.split('?')[0]
            ?.split('/')
          const referral_link = raw[raw.length - 1]
          await storage.setString(REFERRAL_LINK, referral_link)
        }
      } catch (error) {
        captureException(
          error as Error,
          'Error in branch referral link parse',
          'File - AppWrapper'
        )
      }
      if (!Config.AMPLITUDE_API_KEY) {
        return
      }
      await Amplitude.initializeAsync(Config.AMPLITUDE_API_KEY)
      Amplitude.setTrackingOptionsAsync({ disableCarrier: true })
    }

    init()
  }, [])

  useEffect(() => {
    const init = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000))
      } catch (err) {
        // Handle error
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
    <View style={styles.container} onLayout={onLayoutRootView}>
      <FlashMessage position="top" style={{ paddingTop: top }} />
      {children}
    </View>
  )
}

export default AppWrapper

const styles = StyleSheet.create({
  container: { flex: 1 },
})
