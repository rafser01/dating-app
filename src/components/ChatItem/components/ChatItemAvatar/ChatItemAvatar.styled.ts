import { StyleSheet } from 'react-native'
import { palette } from '../../../../theme'

export const CHAT_AVATAR_WIDTH = 60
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
  starIconGroup: {
    borderRadius: 30,
    width: 30,
    height: 30,
    backgroundColor: palette.purpleLight,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: -20,
    borderWidth: 3,
    borderColor: palette.white,
    marginRight: -5,
  },
  starIcon: { width: 20, height: 20 },
})
