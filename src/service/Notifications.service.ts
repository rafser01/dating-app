import * as Notifications from 'expo-notifications'
import { getConversationsThunk, setConversations } from '../store/matches'
import { QueryClient } from 'react-query'
import { navigationRef } from '../navigation'
import { captureException } from '../utils/sentry'
import { SENTRY_LOG } from '../constants/sentryLog'
import { getConversation, getConversations } from '../fetchers/conversations'
import { sendbird } from '../../App'
import store from '../store'

export type TResponseHandler = {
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
          if (!sendbird.currentUser) {
            const sb_access_token =
              store?.getState().matches.conversations?.sb_user_access_token
            if (!sb_access_token) {
              const conversations = await getConversations()
              store?.dispatch(setConversations(conversations))
              await initSendBird()
            }
          }

          if (payload?.channelId) {
            const conversation = await getConversation(
              payload?.channelId as string
            )
            if (conversation) {
              navigate('MESSAGES_NAVIGATOR' as never, { conversation } as never)
            }
          } else {
            navigate(
              'PRIMARY_NAVIGATOR' as never,
              { screen: 'MATCHES_NAVIGATOR' } as never
            )
          }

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
