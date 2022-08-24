import { StyleSheet } from 'react-native'
import { CHAT_AVATAR_WIDTH } from './ChatItemAvatar'

const EMPTY_CHAT_AVATAR_WIDTH = CHAT_AVATAR_WIDTH + 4

export const styles = StyleSheet.create({
  emptyAvatarContainer: {
    width: EMPTY_CHAT_AVATAR_WIDTH,
    height: EMPTY_CHAT_AVATAR_WIDTH,
    borderRadius: EMPTY_CHAT_AVATAR_WIDTH / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageStyle: {
    width: CHAT_AVATAR_WIDTH,
    height: CHAT_AVATAR_WIDTH,
  },
  loaderStyle: {
    marginLeft: 38,
    marginTop: 19,
  },
})
