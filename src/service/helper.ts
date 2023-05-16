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

export const onboardingProgress = (screenName: string, version?: number) => {
  switch (screenName) {
    case 'SIGN_UP_NAME_SCREEN':
      return 1 / 17
    case 'SIGN_UP_EMAIL_SCREEN':
      return 2 / 17
    case 'SIGN_UP_BIRTHDAY_SCREEN':
      return 3 / 17
    case 'SIGN_UP_NOTIFICATION_SCREEN':
      return 4 / 17
    case 'SIGN_UP_LOCATION_SCREEN':
      return 5 / 17
    case 'SIGN_UP_GENDER_SCREEN':
      return 6 / 17
    case 'SIGN_UP_HEIGHT_SCREEN':
      return 7 / 17
    case 'SIGN_UP_SINGLE_ANSWER':
      return (8 + (version ? version : 0)) / 17
    case 'SIGN_UP_HIGHEST_EDUCATION_SCREEN':
      return 11 / 17
    case 'SIGN_UP_MASS_SCREEN':
      return 12 / 17
    case 'SIGN_UP_CHURCH_TEACHINGS_SCREEN':
      return 13 / 17
    case 'SIGN_UP_DATING_INTENTIONS_SCREEN':
      return 14 / 17
    case 'SIGN_UP_PHOTOS_SCREEN':
      return 15 / 17
    case 'SIGN_UP_PROFILE_ANSWERS_SCREEN':
      return 16 / 17
    default:
      return 0
  }
}
