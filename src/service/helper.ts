import { getConversation, getConversations } from '../fetchers/conversations'
import { navigationRef } from '../navigation/utils/Linking.navigation'
import store from '../store'
import { setConversations } from '../store/matches'
import { captureException } from '../utils/sentry'
import { sendbird } from '../../AppWrapper'

export const navigateToChatScreen = async (
  channelId: string | null,
  initSendBird: () => void
) => {
  try {
    if (!sendbird.currentUser) {
      const sb_access_token =
        store?.getState().matches.conversations?.sb_user_access_token
      if (!sb_access_token) {
        const conversations = await getConversations()
        store?.dispatch(setConversations(conversations))
        await initSendBird()
      }
    }
    const navigate = navigationRef.current?.navigate
    if (!navigate) {
      return new Error('Navigation not initialized')
    }
    if (channelId) {
      const conversation = await getConversation(channelId)
      if (conversation) {
        navigate('MESSAGES_NAVIGATOR' as never, { conversation } as never)
      }
    } else {
      navigate(
        'PRIMARY_NAVIGATOR' as never,
        { screen: 'MATCHES_NAVIGATOR' } as never
      )
    }
  } catch (error) {
    captureException(error as Error, '', '')
  }
}
