import { Linking } from 'react-native'
import { navigateToChatScreen } from './helper'
import store from '../store'
import {
  setOpenEmailSettings,
  updateMatchesNavigationDefaultRoot,
  updatePrimaryNavigationDefaultRoot,
} from '../store/navigation'
import {
  LIKES_NAVIGATOR,
  MATCHES_NAVIGATOR,
  MESSAGES_NAVIGATOR,
  USER_NAVIGATOR,
} from '../navigation/constants/navigation.constant'

export type TDeelLinkHandler = {
  initSendBird: () => void
  path?: string
}
export const handleDeepLinkAction = async ({
  initSendBird,
  path,
}: TDeelLinkHandler) => {
  const url: string | null = path ? path : await Linking.getInitialURL()
  // matches/:matchId
  if (url && url.includes('matches')) {
    const splittedUrl = url.split('/')
    if (
      splittedUrl.length > 1 &&
      splittedUrl[splittedUrl.length - 1] != 'matches'
    ) {
      const channelId = splittedUrl[splittedUrl.length - 1]
      store?.dispatch(updatePrimaryNavigationDefaultRoot(MATCHES_NAVIGATOR))
      store?.dispatch(updateMatchesNavigationDefaultRoot(MESSAGES_NAVIGATOR))
      await navigateToChatScreen(channelId, initSendBird)
    } else {
      store?.dispatch(updatePrimaryNavigationDefaultRoot(MATCHES_NAVIGATOR))
      await navigateToChatScreen(null, initSendBird)
    }
  }
  // email/unsubscribe
  if (url?.includes('/email/unsubscribe')) {
    store?.dispatch(updatePrimaryNavigationDefaultRoot(USER_NAVIGATOR))
    store?.dispatch(setOpenEmailSettings(true))
  }

  // open/likes
  if (url?.includes('/open/likes')) {
    store.dispatch(updatePrimaryNavigationDefaultRoot(LIKES_NAVIGATOR))
  }
}
