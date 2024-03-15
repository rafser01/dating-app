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
import { captureMessage } from '@sentry/react-native'

import { captureException } from './src/utils/sentry'
import { initializeSendbird } from './src/utils/initSendBird'
import { ampli } from './src/ampli'
import { palette } from './src/theme'

import { handleDeepLinkAction } from './src/service/DeepLink.service'
import { storage } from './src/utils'
import { REFERRAL_LINK, REFERRAL_LINK_PREMIUM_1 } from './src/constants'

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
    'TiemposHeadline-Regular': require('./src/assets/fonts/TiemposHeadline-Regular.ttf'),
    'TiemposHeadline-Semibold': require('./src/assets/fonts/TiemposHeadline-Semibold.ttf'),
    'TiemposHeadline-Medium': require('./src/assets/fonts/TiemposHeadline-Medium.ttf'),
    'TiemposHeadline-Bold': require('./src/assets/fonts/TiemposHeadline-Bold.ttf'),
    Goulong: require('./src/assets/fonts/Goulong.ttf'),
    GoulongBold: require('./src/assets/fonts/GoulongBold.ttf'),
    'SourceSerif4_18pt-SemiBold': require('./src/assets/fonts/SourceSerif4_18pt-SemiBold.ttf'),
    'SourceSerif4_18pt-Bold': require('./src/assets/fonts/SourceSerif4_18pt-Bold.ttf'),
  })

  const getUTMData = async () => {
    // utm_source, -> marketing channel (where)
    // utm_campaign -> campaign name, (name of the campaign)
    // utm_medium -> type of promotion like social_media, cpc,
    const latestReferringParams = await branch.getLatestReferringParams()

    if (
      latestReferringParams &&
      latestReferringParams['+clicked_branch_link']
    ) {
      const utm_source = latestReferringParams['utm_source'] // Replace this with the actual parameter name used in your deep link
      const utm_medium = latestReferringParams['utm_medium']
      const utm_campaign = latestReferringParams['utm_campaign']
      const channel = latestReferringParams['~channel'] // Replace this with the actual parameter name used in your deep link
      const feature = latestReferringParams['~feature']
      const campaign = latestReferringParams['~campaign']

      if (utm_source || channel) {
        ampli.fillMarketingChannel({
          utm_source: (utm_source as string) || (channel as string),
        })
      }
      if (utm_medium || feature) {
        ampli.fillTheMediumOfTraffic({
          utm_medium: (utm_medium as string) || (feature as string),
        })
      }
      if (utm_campaign || campaign) {
        ampli.fillCampaignName({
          utm_campaign: (utm_campaign as string) || (campaign as string),
        })
      }
    }
  }

  useEffect(() => {
    let isMounted = true
    const init = async () => {
      if (!ampli.isLoaded) {
        ampli.load({
          client: { apiKey: Config.AMPLITUDE_API_KEY },
        })
      }

      branch.subscribe({
        // eslint-disable-next-line
        onOpenStart: ({ uri, cachedInitialEvent }) => {},
        onOpenComplete: async ({ error, params, uri }) => {
          if (error) {
            captureException(new Error(error), 'DEEP_LINK', '')
          }
          try {
            getUTMData()
          } catch (error) {
            captureException(error, 'UTM DATA', '')
          }
          if (params && params['$deeplink_path']) {
            captureMessage(
              `ShareContent ${params['$deeplink_path']} - ${params['~referring_link']}`
            )
            const deep_link_path = params['$deeplink_path'].toString()
            if (deep_link_path.includes('subscribe')) {
              if (deep_link_path.includes('one_month_trail_has_expired')) {
                ampli.clickEmailLink({ type: 'one_month_trial_expire' })
              }
              // store.dispatch(setSubscriptionVisibility(true))
              // setSubscriptionVisibility is deprecated. Navigate  or open subscription popup
            } else if (deep_link_path.includes('signup?type=one_month_trail')) {
              if (params?.referral) {
                await storage.setString(
                  REFERRAL_LINK_PREMIUM_1,
                  params?.referral
                )
              } else {
                // TODO: test on android
                const splitted_array = uri?.split('/')
                const referral_code = splitted_array[splitted_array?.length - 1]
                await storage.setString(REFERRAL_LINK_PREMIUM_1, referral_code)
              }
            } else if (deep_link_path.includes('signup')) {
              if (params?.referral) {
                await storage.setString(
                  REFERRAL_LINK,
                  params?.referral.toString()
                )
              } else {
                if (uri) {
                  const splitted_array = uri?.split('/')
                  const referral_code =
                    splitted_array[splitted_array?.length - 1]
                  await storage.setString(REFERRAL_LINK, referral_code)
                }
              }
            }
          } else if (uri) {
            if (isMounted) handleDeepLinkAction({ path: uri })
          }
        },
      })

      if (!Config.AMPLITUDE_API_KEY) {
        return
      }
    }
    init()
    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    let isMounted = true
    const init = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 3000))
      } catch (err) {
        // Handle error
      } finally {
        if (isMounted) setAppIsReady(true)
      }
    }
    init()
    return () => {
      isMounted = false
    }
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
