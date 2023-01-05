import { getConversation, getConversations } from '../fetchers/conversations'
import { navigationRef } from '../navigation/utils/Linking.navigation'
import store from '../store'
import { setConversation, setConversations } from '../store/matches'
import { captureException } from '../utils/sentry'
import { sendbird } from '../../AppWrapper'
import { MESSAGES_NAVIGATOR } from '../navigation/constants/navigation.constant'

export const navigateToChatScreen = async (channelId: string | null) => {
  try {
    if (channelId) {
      const conversation = await getConversation(channelId)
      if (conversation) {
        store?.dispatch(setConversation(conversation))
        if (navigationRef.current?.navigate) {
          navigationRef.current?.navigate(MESSAGES_NAVIGATOR as never)
        }
      }
    }
    if (!sendbird.currentUser) {
      const sb_access_token =
        store?.getState().matches.conversations?.sb_user_access_token
      if (!sb_access_token) {
        const conversations = await getConversations()
        store?.dispatch(setConversations(conversations))
      }
    }
  } catch (error) {
    captureException(error as Error, '', '')
  }
}
