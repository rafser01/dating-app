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
import { palette } from './src/theme'
import { useSelector } from 'react-redux'
import store, { RootState } from './src/store'
import { setSubscriptionVisibility } from './src/store/common'
import { handleDeepLinkAction } from './src/service/DeepLink.service'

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
      if (!user) {
        getInitialAttributeFromBranch()
      }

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
        if (utm_source) {
          ampli.fillMarketingChannel({
            utm_source: utm_source as string,
          })
        }
        if (utm_medium) {
          ampli.fillTheMediumOfTraffic({
            utm_medium: utm_medium as string,
          })
        }
        if (utm_campaign) {
          ampli.fillCampaignName({
            utm_campaign: utm_campaign as string,
          })
        }
      }
      branch.subscribe({
        // eslint-disable-next-line
        onOpenStart: ({ uri, cachedInitialEvent }) => {},
        onOpenComplete: ({ error, params, uri }) => {
          if (error) {
            captureException(new Error(error), 'DEEP_LINK', '')
          }
          if (params && params['$deeplink_path']) {
            const deep_link_path = params['$deeplink_path'].toString()
            if (deep_link_path.includes('subscribe')) {
              if (deep_link_path.includes('one_month_trail_has_expired')) {
                ampli.clickEmailLink({ type: 'one_month_trial_expire' })
              }
              store.dispatch(setSubscriptionVisibility(true))
              //1 navigate to subscribe screen -> Done
              // if user is logged in, if yes, show subscribe popup
              // create a new navigation option and render subscribe component there or open through modal
              // TODO: 2 save data in amplitude
              // referral shared : type -> one_month_trial, campaign: chicago_dc, referrer -> phone number, channel -> whatsapp or email etc
              // referral installation -> type -> one_month_trial, referrer -> phone number, user_phone -> phone number
              // click_email_link -> type: one_month_trial_expire
              // 3 update subscription event in amplitude -> Done
              // add optional property isSubscribedFromEmailLink
            }
          } else if (uri) {
            handleDeepLinkAction({ path: uri })
          }
        },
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
