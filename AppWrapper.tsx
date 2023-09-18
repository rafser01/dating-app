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
import { handleDeepLinkAction } from './src/service/DeepLink.service'
import { palette } from './src/theme'
import { useSelector } from 'react-redux'
import { RootState } from './src/store'

type Props = {
  children: ReactNode
}
export const sendbird = initializeSendbird()

const AppWrapper = ({ children }: Props) => {
  const { top } = useSafeAreaInsets()
  const { user } = useSelector((state: RootState) => state.auth)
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
      if (!ampli.isLoaded) {
        await ampli.load({
          client: { apiKey: Config.AMPLITUDE_API_KEY },
        })
      }
      getInitialAttributeFromBranch()
      // branch.subscribe(async ({ error, uri }) => {
      //   if (uri) {
      //     handleDeepLinkAction({ path: uri })
      //   }
      //   if (!user) {
      //     await getInitialAttributeFromBranch()
      //   }

      //   if (error) {
      //     captureException(new Error(error), '', '')
      //     return
      //   }
      // })
      branch.subscribe({
        onOpenStart: ({uri, cachedInitialEvent}) => {
          
        },
        onOpenComplete: ({
          error,
          params,
          uri
      }) => {
        if(params && params['$deeplink_path']){
          console.log('deep link ', params['$deeplink_path']) // subscribe?type=one_month_trail_expire
        }
        // console.log('erin completeror ', error)
        // console.log('in params',params)
        // console.log('in uri',uri)
      }
      })
      // Following variables will be used in api in referral
      // const latestParams = await branch.getLatestReferringParams() // params from last open
      if (!user) {
        await getInitialAttributeFromBranch()
      }
      if (!Config.AMPLITUDE_API_KEY) {
        return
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

  if (!appIsReady && !fontsLoaded) return <View style={styles.container} />
  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      <FlashMessage position="top" style={{ paddingTop: top }} />
      {children}
    </View>
  )
}

export default AppWrapper

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: palette.white },
})
