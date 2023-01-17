import { useFonts } from 'expo-font'
import React, { ReactNode, useEffect } from 'react'
import { useCallback } from 'react'
import { useState } from 'react'
import { View, StyleSheet } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import FlashMessage from 'react-native-flash-message'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import branch from 'react-native-branch'
import Config from 'react-native-config'
import { captureException } from './src/utils/sentry'
import { initializeSendbird } from './src/utils/initSendBird'
import { getInitialAttributeFromBranch } from './src/utils/branch-sdk'
import { ampli } from './src/ampli'
import { useDispatch } from 'react-redux'
import { AppDispatch } from './src/store'
import { updatePrimaryNavigationDefaultRoot } from './src/store/navigation'
import { LIKES_NAVIGATOR } from './src/navigation/constants/navigation.constant'
import { handleDeepLinkAction } from './src/service/DeepLink.service'

type Props = {
  children: ReactNode
}
export const sendbird = initializeSendbird()

const AppWrapper = ({ children }: Props) => {
  const { top } = useSafeAreaInsets()

  const [appIsReady, setAppIsReady] = useState<boolean>(false)
  const dispatch = useDispatch<AppDispatch>()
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
      branch.subscribe(async ({ error, uri }) => {
        if (uri) {
          alert(uri)
          handleDeepLinkAction({ path: uri })
        }
        if (uri?.includes('open/likes')) {
          dispatch(updatePrimaryNavigationDefaultRoot(LIKES_NAVIGATOR))
          // store.dispatch(updatePrimaryNavigationDefaultRoot(LIKES_NAVIGATOR))
        }
        await getInitialAttributeFromBranch()
        if (error) {
          captureException(new Error(error), '', '')
          return
        }
      })
      // Following variables will be used in api in referral
      // const latestParams = await branch.getLatestReferringParams() // params from last open
      await getInitialAttributeFromBranch()
      if (!Config.AMPLITUDE_API_KEY) {
        return
      }
      if (!ampli.isLoaded) {
        await ampli.load({
          client: { apiKey: Config.AMPLITUDE_API_KEY },
        })
      }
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
