import { Linking, Platform } from 'react-native'
import { navigateToChatScreen } from './helper'
import store from '../store'
import {
  setOpenEmailSettings,
  updatePrimaryNavigationDefaultRoot,
} from '../store/navigation'
import {
  LIKES_NAVIGATOR,
  MATCHES_NAVIGATOR,
  USER_NAVIGATOR,
} from '../navigation/constants/navigation.constant'
import { ampli } from '../ampli'
import { navigationRef } from '../navigation/utils/Linking.navigation'

export type TDeelLinkHandler = {
  path?: string
}
export const handleDeepLinkAction = async ({ path }: TDeelLinkHandler) => {
  const url: string | null = path ? path : await Linking.getInitialURL()
  if (!url) {
    return
  }
  // matches/:matchId
  if (url && url.includes('matches')) {
    ampli.clickMatchPushNotification({ platform: Platform.OS })
    const splittedUrl = url.split('/')
    if (
      splittedUrl.length > 1 &&
      splittedUrl[splittedUrl.length - 1] != 'matches'
    ) {
      const channelId = splittedUrl[splittedUrl.length - 1]
      await navigateToChatScreen(channelId)
    } else {
      store?.dispatch(updatePrimaryNavigationDefaultRoot(MATCHES_NAVIGATOR))
      await navigateToChatScreen(null)
    }
  }
  handleLikesUnsubscribeDeepLink(url)
}

export const handleLikesUnsubscribeDeepLink = (url: string) => {
  // email/unsubscribe
  if (url?.includes('/email/unsubscribe')) {
    if (Platform.OS == 'ios') {
      store?.dispatch(updatePrimaryNavigationDefaultRoot(USER_NAVIGATOR))
    }
    store?.dispatch(setOpenEmailSettings(true))
    if (Platform.OS == 'android') {
      navigationRef?.current?.navigate(USER_NAVIGATOR as never)
    }
  }

  // open/likes
  if (url?.includes('/open/likes')) {
    ampli.clickReceiveLikePushNotification({ platform: Platform.OS })
    if (Platform.OS == 'android') {
      navigationRef?.current?.navigate(LIKES_NAVIGATOR as never)
      return
    }
    store.dispatch(updatePrimaryNavigationDefaultRoot(LIKES_NAVIGATOR))
  }
}
