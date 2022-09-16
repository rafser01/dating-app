import { Linking } from 'react-native'
import { navigateToChatScreen } from './helper'
import { navigationRef } from '../navigation/utils/Linking.navigation'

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
      await navigateToChatScreen(channelId, initSendBird)
    } else {
      await navigateToChatScreen(null, initSendBird)
    }
  }
  // email/unsubscribe
  if (url?.includes('/email/unsubscribe')) {
    navigationRef.current?.navigate('USER_NAVIGATOR', {
      openEmailSettings: true,
    })
  }

  // open/likes
  if (url?.includes('/open/likes')) {
    navigationRef.current?.navigate('LIKES_NAVIGATOR')
  }
}
