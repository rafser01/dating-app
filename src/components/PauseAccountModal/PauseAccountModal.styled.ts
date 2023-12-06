import { StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import { palette, typography } from '../../theme'
import { IS_IOS } from '../../constants/breakpoint'

const MARGIN_X_MODAL = SCREEN_WIDTH * 0.07
const IMAGE_SIZE = SCREEN_WIDTH * 0.6

export const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignContent: 'center',
    alignSelf: 'center',
    borderRadius: 10,
    maxHeight: SCREEN_HEIGHT * (IS_IOS ? 0.62 : 0.58),
    marginHorizontal: MARGIN_X_MODAL,
    backgroundColor: palette.white,
  },
  imgStyle: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
  },
  titleStyle: {
    fontSize: 27,
  },

  descStyle: {
    marginTop: 15,
    fontSize: 14,
    color: palette.bold,
    paddingRight: 20,
  },
  buttonContainer: {
    marginTop: 35,
    alignItems: 'flex-start',
  },
  button: {
    backgroundColor: palette.primary,
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  buttonLabel: {
    fontFamily: typography['poppins-medium'],
    fontSize: 16,
    color: palette.white,
  },
  cancel: { alignItems: 'center', marginTop: 60 },
})
