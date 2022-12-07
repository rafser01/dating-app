import * as Notifications from 'expo-notifications'
import { getConversationsThunk } from '../../store/matches'
import { QueryClient } from 'react-query'
import { navigationRef } from '../../navigation/utils/Linking.navigation'
import { captureException } from '../../utils/sentry'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { navigateToChatScreen } from '../helper'
import { TSendBirdNotificationPayload } from './Notifications.type'
import { updateReferAward } from '../../store'

export type ActionType = 'notification' | 'deepLink'
export interface TResponseHandler {
  dispatch: (action: unknown) => void
  event: Notifications.NotificationResponse
  updateBadge: (queryClient: QueryClient | null) => void
  queryClient: QueryClient
  initSendBird: () => void
}

export const responseHandler = async ({
  dispatch,
  event,
  updateBadge,
  queryClient,
  initSendBird,
}: TResponseHandler) => {
  dispatch(getConversationsThunk())
  await updateBadge(queryClient)
  try {
    const payload = event?.notification?.request?.content?.data
    const sendBirdPayload = event?.notification?.request?.trigger
      ?.payload as TSendBirdNotificationPayload
    const message: string | null = event?.notification?.request?.content?.body
    const navigate = navigationRef.current?.navigate
    if (!navigate) {
      captureException(new Error('Navigation does not exist'), '', '')
      return
    }
    if (message) {
      switch (true) {
        case message?.includes('just liked you'):
          navigate(
            'PRIMARY_NAVIGATOR' as never,
            { screen: 'LIKES_NAVIGATOR' } as never
          )
          return
        case message.includes('a new match'):
          navigate(
            'PRIMARY_NAVIGATOR' as never,
            { screen: 'MATCHES_NAVIGATOR' } as never
          )
          return
        case message?.includes('a new message'):
          if (sendBirdPayload && sendBirdPayload?.sendbird) {
            await navigateToChatScreen(
              sendBirdPayload?.sendbird?.channel?.channel_url as string,
              initSendBird
            )
            return
          }
          await navigateToChatScreen(payload?.channelId as string, initSendBird)
          return
        case message?.includes('You received 10 super likes for referring'):
          dispatch(updateReferAward('referrer'))
          return
      }
    }
  } catch (error) {
    captureException(
      (error as Error) ||
        new Error('addNotificationResponseReceivedListener -> catch'),
      SENTRY_LOG.NOTIFICATION_ERROR,
      ''
    )
  }
}
