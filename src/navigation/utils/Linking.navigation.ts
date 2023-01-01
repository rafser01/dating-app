import {
  createNavigationContainerRef,
  LinkingOptions,
  ParamListBase,
} from '@react-navigation/native'
import { Linking } from 'react-native'
import * as Notifications from 'expo-notifications'

import {
  BRANCH_CUSTOM_DOMAIN_ROOT,
  BRANCH_SUBDOMAIN_ROOT,
  BRANCH_TEST_SUBDOMAIN_ROOT,
  DEEP_LINK_ROOT,
} from '../constants'
import { ActionType } from '../../service'
import { handleDeepLinkAction } from '../../service/DeepLink.service'

export const navigationRef = createNavigationContainerRef()

type Props = {
  setPendingNotification: (v: boolean) => void
  handleAction: (v: ActionType) => void
  setPendingDeeplinkAction: (v: boolean) => void
  initSendBird: () => void
}

export const linkingConfig = ({
  setPendingNotification,
  handleAction,
  setPendingDeeplinkAction,
  initSendBird,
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
      const listenerLink = Linking.addEventListener('url', onReceiveURL)

      const subscription =
        Notifications.addNotificationResponseReceivedListener((response) => {
          const url =
            (response?.notification?.request?.content?.data?.url as string) ||
            response?.notification?.request?.trigger?.payload?.link
          if (!navigationRef.isReady()) {
            setPendingNotification(true)
          } else {
            handleAction('notification')
          }
          handleDeepLinkAction({ initSendBird, path: url })
          listener(url)
        })

      return () => {
        listenerLink.remove()
        subscription.remove()
      }
    },
  }
}
