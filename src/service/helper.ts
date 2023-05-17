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

export const onboardingProgress = (
  screenName: string,
  completedPage: boolean,
  version?: number
) => {
  let currentProgress = 0
  switch (screenName) {
    case 'SIGN_UP_NAME_SCREEN':
      currentProgress = 1
      break
    case 'SIGN_UP_EMAIL_SCREEN':
      currentProgress = 2
      break
    case 'SIGN_UP_BIRTHDAY_SCREEN':
      currentProgress = 3
      break
    case 'SIGN_UP_NOTIFICATION_SCREEN':
      currentProgress = 4
      break
    case 'SIGN_UP_LOCATION_SCREEN':
      currentProgress = 5 / 17
      break
    case 'SIGN_UP_GENDER_SCREEN':
      currentProgress = 6 / 17
      break
    case 'SIGN_UP_HEIGHT_SCREEN':
      currentProgress = 7 / 17
      break
    case 'SIGN_UP_SINGLE_ANSWER':
      currentProgress = 8 + (version ? version : 0)
      break
    case 'SIGN_UP_HIGHEST_EDUCATION_SCREEN':
      currentProgress = 11
      break
    case 'SIGN_UP_MASS_SCREEN':
      currentProgress = 12
      break
    case 'SIGN_UP_CHURCH_TEACHINGS_SCREEN':
      currentProgress = 13
      break
    case 'SIGN_UP_DATING_INTENTIONS_SCREEN':
      currentProgress = 14
      break
    case 'SIGN_UP_PHOTOS_SCREEN':
      currentProgress = 15
      break
    case 'SIGN_UP_PROFILE_ANSWERS_SCREEN':
      currentProgress = 16
      break
  }

  if (!completedPage) {
    currentProgress -= 1
  }

  return currentProgress / 17
}
