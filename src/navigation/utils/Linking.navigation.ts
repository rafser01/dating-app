import { LinkingOptions, ParamListBase } from '@react-navigation/native'
import { Linking } from 'react-native'
import * as Notifications from 'expo-notifications'
import {
  BRANCH_CUSTOM_DOMAIN_ROOT,
  BRANCH_SUBDOMAIN_ROOT,
  BRANCH_TEST_SUBDOMAIN_ROOT,
  DEEP_LINK_ROOT,
} from '../constants'
import { navigationRef } from '../Root.navigator'
import { ActionType } from '../../service'

type Props = {
  setPendingNotification: (v: boolean) => void
  handleAction: (v: ActionType) => void
  setPendingDeeplinkAction: (v: boolean) => void
}

export const linkingConfig = ({
  setPendingNotification,
  handleAction,
  setPendingDeeplinkAction,
}: Props): LinkingOptions<ParamListBase> => {
  return {
    prefixes: [
      DEEP_LINK_ROOT,
      BRANCH_CUSTOM_DOMAIN_ROOT,
      BRANCH_SUBDOMAIN_ROOT,
      BRANCH_TEST_SUBDOMAIN_ROOT,
    ],
    async getInitialURL() {
      let url: string | null = await Linking.getInitialURL()
      if (url != null) {
        if (!navigationRef.isReady()) {
          setPendingDeeplinkAction(true)
        } else {
          handleAction('deepLink')
        }
        return url
      }
      const response = await Notifications.getLastNotificationResponseAsync()
      url = response?.notification?.request?.content?.data?.url as string

      return url
    },
    subscribe(listener) {
      const onReceiveURL = ({ url }: { url: string }) => listener(url)
      Linking.addEventListener('url', onReceiveURL)

      const subscription =
        Notifications.addNotificationResponseReceivedListener((response) => {
          const url = response?.notification?.request?.content?.data
            ?.url as string
          if (!navigationRef.isReady()) {
            setPendingNotification(true)
          } else {
            handleAction('notification')
          }
          listener(url)
        })

      return () => {
        Linking.removeEventListener('url', onReceiveURL)
        subscription.remove()
      }
    },
  }
}
